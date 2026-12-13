import type { MetadataRoute } from "next";
import { productionSiteUrl } from "@/config/site";
import { servicePagePath, servicePages } from "@/data/service-pages";

/** Public, indexable routes. Hash sections on the homepage are not separate URLs. */
const staticRoutes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  ...servicePages.map((page) => ({
    path: servicePagePath(page.slug),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  })),
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
];

function canonicalUrl(path: string): string {
  return path === "/" ? productionSiteUrl : `${productionSiteUrl}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return staticRoutes.map(({ path, changeFrequency, priority }) => ({
    url: canonicalUrl(path),
    lastModified,
    changeFrequency,
    priority,
  }));
}
