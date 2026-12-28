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

function isProductionOrDeployed(): boolean {
  return (
    process.env.NODE_ENV === "production" ||
    process.env.VERCEL === "1" ||
    process.env.VERCEL_ENV === "production" ||
    process.env.VERCEL_ENV === "preview"
  );
}

function normalizeOrigin(raw: string): string | null {
  try {
    const parsed = new URL(raw.includes("://") ? raw : `https://${raw}`);
    const hostname = parsed.hostname.replace(/^www\./, "");
    if (hostname === "strataaitechnologies.com") {
      return PRODUCTION_URL;
    }
    if (isLocalHost(hostname)) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

/**
 * Origin used only for local `next dev` (relative links still work).
 * Production and Vercel builds always use PRODUCTION_URL so a mis-set
 * NEXT_PUBLIC_SITE_URL cannot leak localhost into canonicals or OG tags.
 */
function resolveDevOrigin(): string {
  if (isProductionOrDeployed()) {
    return PRODUCTION_URL;
  }
  const fromEnv = readEnv(process.env.NEXT_PUBLIC_SITE_URL);
  const normalized = fromEnv ? normalizeOrigin(fromEnv) : null;
  return normalized ?? LOCAL_URL;
}

export const productionSiteUrl = PRODUCTION_URL;
export const ogImageUrl = `${PRODUCTION_URL}/opengraph-image`;
/** Local origin in `next dev`; production domain everywhere else. */
export const siteUrl = resolveDevOrigin();

export const siteConfig = {
  name: "STRATA AI Technologies",
  shortName: "STRATA",
  url: PRODUCTION_URL,
  locale: "en_GB",
  language: "en",
  title: "STRATA AI Technologies | Software House in Islamabad, Pakistan",
  tagline: "Smart Software & Websites Built for Growing Businesses.",
  description:
    "Software house in Islamabad, led by a PhD in AI. We build websites, mobile apps, business software and AI tools for companies in Pakistan, the UK and beyond.",
  footerDescription:
    "STRATA AI Technologies is a software house in Islamabad. We build websites, mobile apps, business software and AI tools for companies in Pakistan, the UK, the USA and Europe.",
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
    email: readEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "info@strataaitechnologies.com",
    phone: readEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    address: readEnv(process.env.NEXT_PUBLIC_CONTACT_ADDRESS),
    /** WhatsApp number, digits only with the country code. Used by the button on every page. */
    whatsapp: "447808453009",
    /** City-level only. Street address is never invented. */
    offices: [
      { place: "Islamabad, Pakistan", href: "/software-house-islamabad" },
      { place: "Manchester, United Kingdom", href: "/app-development-uk" },
    ],
  },

  legal: {
    effectiveDate: "2026-12-13",
    lastUpdated: "2026-12-13",
  },
} as const;

export type SiteConfig = typeof siteConfig;
