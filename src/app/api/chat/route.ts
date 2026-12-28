import { NextResponse } from "next/server";
import { buildChatEmail } from "@/lib/chat/email";
import { isReach } from "@/lib/chat/match";
import { chatLimits, type ChatContact, type ChatMessage } from "@/lib/chat/types";
import { sendToTeam } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_BODY_CHARS = 60_000;

function json(ok: boolean, status: number) {
  return NextResponse.json({ ok }, { status, headers: { "Cache-Control": "no-store" } });
}

/** Only pages on this website may send chats. */
function isOwnSite(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function readMessages(value: unknown): ChatMessage[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > chatLimits.messages) return null;
  const messages: ChatMessage[] = [];
  for (const item of value) {
    const { from, text, at } = (item ?? {}) as Record<string, unknown>;
    if ((from !== "visitor" && from !== "site") || typeof text !== "string" || typeof at !== "number") return null;
    const limit = from === "visitor" ? chatLimits.visitorText : chatLimits.siteText;
    if (!text.trim() || text.length > limit || !Number.isFinite(at)) return null;
    messages.push({ from, text: text.trim(), at });
  }
  return messages.some((message) => message.from === "visitor") ? messages : null;
}

function readContact(value: unknown): ChatContact | null | undefined {
  if (value === null || value === undefined) return null;
  const { name, reach } = value as Record<string, unknown>;
  if (typeof reach !== "string" || !isReach(reach)) return undefined;
  return { name: typeof name === "string" ? name.trim().slice(0, chatLimits.name) : "", reach: reach.trim() };
}

export async function POST(request: Request) {
  if (!isOwnSite(request)) return json(false, 403);

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const visitor = forwarded || request.headers.get("x-real-ip") || "unknown";
  if (isRateLimited(`chat:${visitor}`, 12)) return json(false, 429);

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) return json(false, 413);
    body = JSON.parse(raw);
    if (typeof body !== "object" || body === null) return json(false, 400);
  } catch {
    return json(false, 400);
  }

  // Automated senders fill in the hidden field. Tell them nothing.
  if (typeof body.website === "string" && body.website.trim()) return json(true, 200);

  const messages = readMessages(body.messages);
  const contact = readContact(body.contact);
  const id = typeof body.id === "string" && /^[a-z0-9-]{8,40}$/i.test(body.id) ? body.id : null;
  if (!messages || contact === undefined || !id) return json(false, 422);

  const page = typeof body.page === "string" && body.page.startsWith("/") ? body.page.slice(0, 200) : "/";
  const result = await sendToTeam(buildChatEmail({ id, messages, contact, page }));
  if (!result.ok) return json(false, result.reason === "not_configured" ? 503 : 502);
  return json(true, 200);
}
