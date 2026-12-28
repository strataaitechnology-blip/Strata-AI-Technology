import { siWhatsapp } from "simple-icons";
import { siteConfig } from "@/config/site";

const greeting = "Hello STRATA AI Technologies, I would like to talk about a project.";

export const whatsappHref = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(greeting)}`;

/** The WhatsApp logo in the corner of every page. Opens a chat with us. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      title="Chat with us on WhatsApp"
      style={{ backgroundColor: `#${siWhatsapp.hex}` }}
      className="fixed bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full text-white sm:h-14 sm:w-14 shadow-[0_8px_24px_-6px_rgb(20_23_28/0.45)] transition-transform hover:scale-105 print:hidden"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
        <path d={siWhatsapp.path} />
      </svg>
    </a>
  );
}
