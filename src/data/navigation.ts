import { placePages } from "@/data/places";
import type { NavItem } from "@/types";

export const serviceNav: NavItem[] = [
  { label: "All Services", href: "/services" },
  { label: "Custom Software", href: "/services/custom-software" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "AI Solutions", href: "/services/ai-solutions" },
  { label: "Business Automation", href: "/services/business-automation" },
];

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", children: serviceNav },
  { label: "Solutions", href: "/solutions" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Team", href: "/team" },
  { label: "FAQ", href: "/faq" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

/** The few links shown in the bar itself. Everything else is in the menu. */
export const barNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blogs" },
  { label: "About", href: "/about" },
];

export const footerNav: NavItem[] = mainNav.map(({ label, href }) => ({ label, href }));

export const primaryCta: NavItem = { label: "Start Your Project", href: "/contact" };

export const footerServiceLinks: NavItem[] = [
  ...serviceNav,
  ...placePages.map(({ linkLabel, path }) => ({ label: linkLabel, href: path })),
];

export const legalNav: NavItem[] = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Refund & Cancellation Policy", href: "/refund-and-cancellation" },
  { label: "Disclaimer", href: "/disclaimer" },
];
