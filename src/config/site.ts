/**
 * Central site configuration.
 *
 * Everything that describes the company lives here or in /src/data so real
 * information can be inserted later WITHOUT touching component code.
 * Anything that is not yet known is `null` and rendered as a clearly-marked
 * placeholder — it is never invented and never emitted in structured data.
 */

const PRODUCTION_URL = "https://www.strataaitechnologies.com";
const LOCAL_URL = "http://localhost:3000";

function readEnv(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function isLocalHost(hostname: string): boolean {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

function normalizeOrigin(raw: string): string | null {
  try {
    const parsed = new URL(raw.includes("://") ? raw : `https://${raw}`);
    const hostname = parsed.hostname.replace(/^www\./, "");
    if (hostname === "strataaitechnologies.com") {
      return PRODUCTION_URL;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

function resolveSiteUrl(): string {
  const fromEnv = readEnv(process.env.NEXT_PUBLIC_SITE_URL);
  const normalized = fromEnv ? normalizeOrigin(fromEnv) : null;
  const localDev = process.env.NODE_ENV !== "production";

  if (normalized) {
    const hostname = new URL(normalized).hostname;
    if (!localDev && isLocalHost(hostname)) {
      return PRODUCTION_URL;
    }
    return normalized;
  }

  return localDev ? LOCAL_URL : PRODUCTION_URL;
}

export const productionSiteUrl = PRODUCTION_URL;
export const siteUrl = resolveSiteUrl();

export const siteConfig = {
  name: "STRATA AI Technologies",
  shortName: "STRATA",
  url: siteUrl,
  locale: "en_US",
  language: "en",
  title: "STRATA AI Technologies | AI & Software Development",
  tagline: "Smart Software & Websites Built for Growing Businesses.",
  description:
    "STRATA AI Technologies delivers custom software development, web and mobile app development, AI solutions, and business automation to help businesses grow.",
  footerDescription:
    "We build custom software, websites, mobile apps, and smart business tools that help companies work faster and grow.",
  ogImageAlt:
    "STRATA AI Technologies — Smart software, websites, and automation for growing businesses.",
  keywords: [
    "software development company",
    "web development",
    "mobile app development",
    "business automation",
    "custom software",
    "AI solutions",
    "cloud hosting",
    "UI/UX design",
  ],

  /**
   * Public contact details. Set the NEXT_PUBLIC_CONTACT_* variables when real
   * details exist. `null` renders a visible placeholder in the UI.
   */
  contact: {
    email: readEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "strataaitechnology@gmail.com",
    phone: readEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    address: readEnv(process.env.NEXT_PUBLIC_CONTACT_ADDRESS),
    /** City-level only. Street address is never invented. */
    city: "Islamabad, Pakistan",
  },

  /** Legal pages. Replace the bracketed placeholders in /src/data/legal.ts. */
  legal: {
    lastUpdated: "2026-09-21",
  },
} as const;

export type SiteConfig = typeof siteConfig;
