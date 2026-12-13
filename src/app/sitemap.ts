import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getPublishedInsights } from "@/lib/insights";
import { workProjects } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/services/business-consulting",
    "/services/data-analytics",
    "/services/digital-development",
    "/services/automation-technology",
    "/approach",
    "/work",
    ...workProjects.map((project) => project.href),
    "/about",
    "/partnerships",
    "/contact",
    "/discuss-your-business",
    "/privacy",
    "/terms",
  ];

  const published = getPublishedInsights();
  if (published.length > 0) {
    routes.push("/insights");
  }

  const lastModified = new Date("2026-12-12");

  const pages: MetadataRoute.Sitemap = routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
  }));

  const articles = published.map((article) => ({
    url: `${site.url}/insights/${article.slug}`,
    lastModified: new Date(article.date),
  }));

  return [...pages, ...articles];
}
