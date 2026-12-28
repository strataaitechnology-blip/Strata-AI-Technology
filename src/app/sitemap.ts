import type { MetadataRoute } from "next";
import { productionSiteUrl } from "@/config/site";
import { getBlogPosts } from "@/lib/blogs/store";
import { placePages } from "@/data/places";
import { projects } from "@/data/projects";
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
  ...placePages.map((page) => ({ path: page.path, changeFrequency: "monthly" as const, priority: 0.9 })),
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/solutions", changeFrequency: "monthly", priority: 0.8 },
  { path: "/portfolio", changeFrequency: "monthly", priority: 0.7 },
  { path: "/team", changeFrequency: "monthly", priority: 0.5 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.7 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
  { path: "/cookie-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/refund-and-cancellation", changeFrequency: "yearly", priority: 0.3 },
  { path: "/disclaimer", changeFrequency: "yearly", priority: 0.3 },
];

function canonicalUrl(path: string): string {
  return path === "/" ? productionSiteUrl : `${productionSiteUrl}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const posts = await getBlogPosts();
  const publishedProjects = projects.filter((project) => !project.isPlaceholder);

  const staticEntries = staticRoutes.map(({ path, changeFrequency, priority }) => ({
    url: canonicalUrl(path),
    lastModified,
    changeFrequency,
    priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = posts.flatMap((post) => {
    const html: MetadataRoute.Sitemap[number] = {
      url: canonicalUrl(`/blogs/${post.slug}`),
      lastModified: new Date(`${post.publishedAt}T00:00:00Z`),
      changeFrequency: "monthly",
      priority: 0.6,
    };
    if (!post.pdfUrl) return [html];
    const pdfPath = post.pdfUrl.startsWith("http") ? post.pdfUrl : canonicalUrl(post.pdfUrl);
    const pdf: MetadataRoute.Sitemap[number] = {
      url: pdfPath,
      lastModified: new Date(`${post.publishedAt}T00:00:00Z`),
      changeFrequency: "yearly",
      priority: 0.4,
    };
    return [html, pdf];
  });

  const projectEntries: MetadataRoute.Sitemap = publishedProjects.map((project) => ({
    url: canonicalUrl(`/portfolio/${project.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.55,
  }));

  return [...staticEntries, ...projectEntries, ...blogEntries];
}
