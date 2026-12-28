import type { ImageAsset } from "@/types";

/**
 * A real photo of the team or office for the top of the homepage.
 * Put the file in /public/images and fill this in, for example:
 * { src: "/images/team.jpg", alt: "The STRATA team in Islamabad", width: 1600, height: 1200 }
 * It fills the first slide. While it is null, the laptop animation plays instead.
 */
export const homePhoto: ImageAsset | null = null as ImageAsset | null;

export const homeServices = [
  {
    title: "Websites",
    href: "/services/web-development",
    image: "/images/art/service-websites.jpg",
    tint: "#dcd8fb",
    text: "Quick to load, clear to read, and easy to order from on any phone.",
  },
  {
    title: "Mobile apps",
    href: "/services/mobile-app-development",
    image: "/images/art/service-apps.jpg",
    tint: "#fbd6bd",
    text: "iPhone and Android apps for booking, buying and tracking orders.",
  },
  {
    title: "Business software",
    href: "/services/custom-software",
    image: "/images/art/service-software.jpg",
    tint: "#c5ebdf",
    text: "Orders, stock and customers together in one system for your staff.",
  },
  {
    title: "Automation",
    href: "/services/business-automation",
    image: "/images/art/service-automation-cards.jpg",
    tint: "#fbe2ae",
    text: "New enquiries and orders logged and answered without retyping.",
  },
  {
    title: "AI tools",
    href: "/services/ai-solutions",
    image: "/images/art/service-ai.jpg",
    tint: "#cbdffb",
    text: "Answers to common questions, and the right page from your files.",
  },
];

export const homeSteps = [
  { title: "You write to us", text: "Tell us what you need in your own words. We reply within 24 hours." },
  { title: "You get a written plan", text: "The work, the price and the dates, agreed before anything starts." },
  { title: "You see the design", text: "We show you the screens first, so you can ask for changes while they are easy to make." },
  { title: "We build and test it", text: "On phones, tablets and computers, before your customers see it." },
  { title: "We launch it", text: "After that we can look after hosting, fixes and updates." },
];

/** Shown on the homepage. The full list is on /faq. */
export const homeFaqIds = ["timeline", "pricing", "changes", "support", "ai-review"];

export const homeNumbers = [
  { value: "5+", label: "years in the industry" },
  { value: "20+", label: "projects delivered" },
  { value: "24", label: "hours or less for a reply" },
];

export const homeClients = [
  { name: "Local shops", text: "Online ordering, stock that stays up to date, and a site people can find on their phone." },
  { name: "Trade companies", text: "Quotes, jobs and invoices kept in one place instead of on paper and in messages." },
  { name: "Professional firms", text: "Client portals, bookings, and documents you can search in seconds." },
  { name: "Startups", text: "A first version you can put in front of customers, and build on afterwards." },
];
