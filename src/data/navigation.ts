import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/#hero" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Team", href: "/#team" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact Us", href: "/#contact" },
];

export const primaryCta: NavItem = { label: "Start Your Project", href: "/#contact" };

export const footerServiceLinks: NavItem[] = [
  { label: "All Services", href: "/services" },
  { label: "Custom Software", href: "/services/custom-software-development" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "AI Solutions", href: "/services/ai-solutions" },
  { label: "Business Automation", href: "/services/business-automation" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];
