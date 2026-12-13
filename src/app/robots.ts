import type { MetadataRoute } from "next";
import { productionSiteUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] }],
    sitemap: `${productionSiteUrl}/sitemap.xml`,
  };
}
