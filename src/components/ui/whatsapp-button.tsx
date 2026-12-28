import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

const greeting = "Hello STRATA AI Technologies, I would like to talk about a project.";

export const whatsappHref = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(greeting)}`;

/** Stays in the corner of every page and opens a WhatsApp chat with us. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="fixed bottom-4 right-4 z-30 flex h-11 items-center gap-2 rounded-full bg-[#0e7a43] pl-3.5 pr-4 text-[0.9375rem] font-semibold text-white shadow-[0_8px_24px_-6px_rgb(20_23_28/0.45)] transition-colors hover:bg-[#0b6337] print:hidden"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
      WhatsApp
    </a>
  );
}
