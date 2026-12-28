import { productionSiteUrl, siteConfig } from "@/config/site";
import { isOrganizationProfileUrl, socialLinks } from "@/config/social";

export const organizationId = `${productionSiteUrl}/#organization`;
const SITE_ID = `${productionSiteUrl}/#website`;
export const ceoId = `${productionSiteUrl}/team#nabeela-kausar`;
const LOGO_URL = `${productionSiteUrl}/logo.png`;

/**
 * Schema.org Organization.
 * Only facts that are genuinely known are emitted. Phone numbers, addresses,
 * social profiles, founding dates, awards, reviews and certifications are
 * intentionally omitted until real values are configured.
 */
export function organizationJsonLd() {
  const { email, phone } = siteConfig.contact;
  const sameAs = socialLinks.flatMap((link) =>
    link.href && isOrganizationProfileUrl(link.href) ? [link.href] : []
  );

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    alternateName: ["STRATA AI", "Strata AI Technologies"],
    url: productionSiteUrl,
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
    },
    image: LOGO_URL,
    description: siteConfig.footerDescription,
    address: [
      { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
      { "@type": "PostalAddress", addressLocality: "Manchester", addressCountry: "GB" },
    ],
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United States" },
      { "@type": "Place", name: "Europe" },
    ],
    knowsAbout: [
      "Artificial intelligence",
      "Web development",
      "Mobile app development",
      "Custom business software",
      "Business automation",
    ],
    employee: {
      "@type": "Person",
      "@id": ceoId,
      name: "Dr. Nabeela Kausar",
      jobTitle: "CEO",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(email || phone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            ...(email ? { email } : {}),
            ...(phone ? { telephone: phone } : {}),
          },
        }
      : {}),
  };
}

/** The CEO, as described on the team page. */
export function ceoJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": ceoId,
    name: "Dr. Nabeela Kausar",
    jobTitle: "CEO",
    description: "CEO of STRATA AI Technologies, with a PhD in Artificial Intelligence.",
    knowsAbout: "Artificial intelligence",
    worksFor: { "@id": organizationId },
    url: canonicalUrl("/team"),
  };
}

export function faqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/** Schema.org WebSite. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: productionSiteUrl,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": organizationId },
  };
}

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? productionSiteUrl : `${productionSiteUrl}${normalized}`;
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  /** Country names. Defaults to everywhere we work. */
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: canonicalUrl(input.path),
    provider: { "@id": organizationId },
    serviceType: input.name,
    areaServed: (input.areaServed ?? ["Pakistan", "United Kingdom", "United States"]).map((name) => ({
      "@type": "Country",
      name,
    })),
  };
}

export function serviceListJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} services`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: canonicalUrl(item.path),
    })),
  };
}

export function mediaUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return canonicalUrl(path);
}

export function blogListJsonLd(posts: Array<{ title: string; slug: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${siteConfig.name} Insights & Blogs`,
    url: canonicalUrl("/blogs"),
    publisher: { "@id": organizationId },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: canonicalUrl(`/blogs/${post.slug}`),
    })),
  };
}

export function blogPostJsonLd(post: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  coverUrl: string;
  pdfUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: siteConfig.language,
    url: canonicalUrl(`/blogs/${post.slug}`),
    image: mediaUrl(post.coverUrl),
    ...(post.pdfUrl
      ? {
          associatedMedia: {
            "@type": "MediaObject",
            encodingFormat: "application/pdf",
            contentUrl: mediaUrl(post.pdfUrl),
          },
        }
      : {}),
    publisher: { "@id": organizationId },
    author: { "@id": organizationId },
    mainEntityOfPage: canonicalUrl(`/blogs/${post.slug}`),
  };
}

/** Serialise JSON-LD safely for use inside a <script> tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
