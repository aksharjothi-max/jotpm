import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getPublishedInsights } from "@/lib/insights";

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
    "/work/business-intelligence-dashboard",
    "/work/customer-management-system",
    "/work/client-portal",
    "/work/workflow-automation",
    "/work/business-website",
    "/insights",
    "/about",
    "/partnerships",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const lastModified = new Date("2026-12-12");

  const pages: MetadataRoute.Sitemap = routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
  }));

  const articles = getPublishedInsights().map((article) => ({
    url: `${site.url}/insights/${article.slug}`,
    lastModified: new Date(article.date),
  }));

  return [...pages, ...articles];
}
