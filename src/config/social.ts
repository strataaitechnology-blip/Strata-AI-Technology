import type { SocialLink } from "@/types";

/**
 * Public social links.
 * Environment variables override these when a dedicated company profile exists.
 * A link with no URL is hidden on the site. To add LinkedIn, set its
 * constant below to the full profile URL.
 */
const readEnv = (value: string | undefined) => value?.trim() || null;

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597362871917";
const INSTAGRAM_URL = "https://www.instagram.com/strata_ai_technologies/";
const LINKEDIN_URL: string | null = null;
const X_URL = "https://x.com/StrataAITech";

export const socialLinks: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: readEnv(process.env.NEXT_PUBLIC_LINKEDIN_URL) ?? LINKEDIN_URL },
  {
    id: "facebook",
    label: "Facebook",
    href: readEnv(process.env.NEXT_PUBLIC_FACEBOOK_URL) ?? FACEBOOK_URL,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: readEnv(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ?? INSTAGRAM_URL,
  },
  { id: "x", label: "X", href: readEnv(process.env.NEXT_PUBLIC_X_URL) ?? X_URL },
];

/** Homepage/app-launch URLs are not company profiles and must not appear in sameAs. */
export function isOrganizationProfileUrl(href: string): boolean {
  try {
    const url = new URL(href);
    const host = url.hostname.replace(/^www\./, "");
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (host === "facebook.com" && path === "/") return false;
    if (host === "instagram.com" && path === "/") return false;
    if ((host === "x.com" || host === "twitter.com") && (path === "/" || path === "/home")) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
