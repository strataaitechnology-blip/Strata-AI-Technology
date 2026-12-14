import type { Metadata } from "next";
import { ogImageUrl, productionSiteUrl, siteConfig } from "@/config/site";

interface BuildMetadataOptions {
  /** Page title without the site name. Omit for the homepage. */
  title?: string;
  description?: string;
  /** Site-relative path used for the canonical URL, e.g. "/about". */
  path?: string;
  noIndex?: boolean;
}

function publicUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? productionSiteUrl : `${productionSiteUrl}${normalized}`;
}

/**
 * Shared metadata builder so every page gets a title, description, canonical
 * URL, Open Graph and Twitter/X tags consistently.
 *
 * The Open Graph image is referenced explicitly because a page-level
 * `openGraph` object replaces the one inherited from the root layout.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  noIndex = false,
}: BuildMetadataOptions = {}): Metadata {
  const url = publicUrl(path);
  const isHome = path === "/";
  const fullTitle = isHome || !title ? siteConfig.title : `${title} | ${siteConfig.name}`;

  return {
    title: isHome || !title ? { absolute: siteConfig.title } : title,
    description,
    metadataBase: new URL(productionSiteUrl),
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: siteConfig.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
  };
}
