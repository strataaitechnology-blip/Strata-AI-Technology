import { productionSiteUrl } from "@/config/site";
import { escapeHtml, singleLine, type EmailMessage } from "@/lib/email";
import type { ChatEmailRequest } from "./types";

function timeIn(zone: string, at: number, withDate = false): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    ...(withDate ? { day: "numeric", month: "long", year: "numeric" } : {}),
  }).format(at);
}

const shorten = (text: string, length: number) => (text.length > length ? `${text.slice(0, length - 1).trimEnd()}…` : text);

/** How the team can answer: an email link, or a WhatsApp link for a full phone number. */
function replyLink(reach: string): string | null {
  if (reach.includes("@")) return `mailto:${reach}`;
  const digits = reach.replace(/\D/g, "").replace(/^00/, "");
  return /^\s*(\+|00)/.test(reach) ? `https://wa.me/${digits}` : null;
}

/** The whole chat as one email to the team. */
export function buildChatEmail({ id, messages, contact, page }: ChatEmailRequest): EmailMessage {
  const firstQuestion = singleLine(messages.find((message) => message.from === "visitor")?.text ?? "");
  const last = messages[messages.length - 1].at;
  const name = contact ? singleLine(contact.name) : "";
  const when = `${timeIn("Asia/Karachi", last, true)} in Islamabad (${timeIn("Europe/London", last)} UK time)`;
  const pageUrl = `${productionSiteUrl}${page}`;

  const subject = contact
    ? `Website chat, please reply: ${name || singleLine(contact.reach)}`
    : `Website chat: ${shorten(firstQuestion, 70)}`;

  const details: Array<[string, string, string?]> = contact
    ? [
        ...(name ? ([["Name", name]] as Array<[string, string]>) : []),
        [
          contact.reach.includes("@") ? "Email" : "Phone or WhatsApp",
          singleLine(contact.reach),
          replyLink(singleLine(contact.reach)) ?? undefined,
        ],
      ]
    : [["Contact", "The visitor did not leave any details, so there is nobody to reply to."]];
  details.push(["Time", when], ["Page", pageUrl, pageUrl]);

  const text = [
    ...details.map(([label, value]) => `${label}: ${value}`),
    "",
    "The chat",
    "",
    ...messages.map(
      (message) =>
        `${message.from === "visitor" ? "Visitor" : "Website"} (${timeIn("Asia/Karachi", message.at)}): ${message.text}`
    ),
  ].join("\n");

  const rows = details
    .map(
      ([label, value, href]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#545b66;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:4px 0;color:#14171c">${
          href ? `<a href="${escapeHtml(href)}" style="color:#1d4ed8">${escapeHtml(value)}</a>` : escapeHtml(value)
        }</td></tr>`
    )
    .join("");

  const chat = messages
    .map((message) => {
      const visitor = message.from === "visitor";
      return `<div style="margin:0 0 10px;padding:10px 14px;border-radius:8px;background:${visitor ? "#fff1e4" : "#f3f4f6"}"><div style="font-size:12px;color:#545b66;margin-bottom:2px">${visitor ? "Visitor" : "Website"}, ${timeIn("Asia/Karachi", message.at)}</div><div style="white-space:pre-wrap">${escapeHtml(message.text)}</div></div>`;
    })
    .join("");

  const html = `<!DOCTYPE html><html lang="en"><body style="margin:0;padding:24px 16px;background:#ffffff;font-family:'Segoe UI',Arial,sans-serif;font-size:15px;line-height:1.5;color:#14171c"><div style="max-width:600px;margin:0 auto"><h1 style="margin:0 0 14px;font-size:20px">${contact ? "A visitor would like a reply" : "Someone used the website chat"}</h1><table cellpadding="0" cellspacing="0" style="margin-bottom:20px;font-size:15px">${rows}</table>${chat}<p style="margin:18px 0 0;font-size:13px;color:#545b66">Times are Islamabad time. The website's answers are automatic.</p></div></body></html>`;

  return {
    subject,
    text,
    html,
    replyTo: contact?.reach.includes("@") ? singleLine(contact.reach) : undefined,
    // Keeps later emails about the same chat together in the inbox.
    headers: { References: `<chat-${id}@strataaitechnologies.com>` },
  };
}
