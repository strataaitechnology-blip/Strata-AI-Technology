import fs from "fs";
import path from "path";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/**
 * Until our own domain is verified with Resend, it only delivers to the address
 * the Resend account was opened with, and only from its own test sender. Once the
 * domain is verified, set CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL.
 */
const FALLBACK_TO = "strataaitechnology@gmail.com";
const FALLBACK_FROM = "STRATA AI Technologies <onboarding@resend.dev>";

/** Read a setting from the environment, or from .env.local when running locally. */
function readEnvVar(key: string): string | undefined {
  const value = process.env[key]?.trim();
  if (value) return value;
  try {
    const envPath = path.resolve(process.cwd(), ".env.local");
    if (fs.existsSync(envPath)) {
      const match = fs.readFileSync(envPath, "utf8").match(new RegExp(`^${key}\\s*=\\s*(.*)$`, "m"));
      return match?.[1]?.trim() || undefined;
    }
  } catch {}
  return undefined;
}

export const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export interface EmailMessage {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  headers?: Record<string, string>;
  attachments?: Array<{ filename: string; content: Buffer }>;
}

export type EmailResult = { ok: true } | { ok: false; reason: "not_configured" | "failed" };

export const isEmailConfigured = () => Boolean(readEnvVar("RESEND_API_KEY"));

/** Send an email to the company inbox. The reason for a failure is logged, never shown to visitors. */
export async function sendToTeam(message: EmailMessage): Promise<EmailResult> {
  const apiKey = readEnvVar("RESEND_API_KEY");
  if (!apiKey) return { ok: false, reason: "not_configured" };

  const to = (readEnvVar("CONTACT_TO_EMAIL") ?? FALLBACK_TO)
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: readEnvVar("CONTACT_FROM_EMAIL") ?? FALLBACK_FROM,
        to: to.length > 0 ? to : [FALLBACK_TO],
        subject: singleLine(message.subject),
        text: message.text,
        html: message.html,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
        ...(message.headers ? { headers: message.headers } : {}),
        ...(message.attachments?.length
          ? {
              attachments: message.attachments.map((file) => ({
                filename: file.filename,
                content: file.content.toString("base64"),
              })),
            }
          : {}),
      }),
      signal: AbortSignal.timeout(15_000),
    });

    if (!response.ok) {
      console.error("[email] Resend refused the message:", response.status, await response.json().catch(() => null));
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (error) {
    console.error("[email] Could not reach Resend", error);
    return { ok: false, reason: "failed" };
  }
}
