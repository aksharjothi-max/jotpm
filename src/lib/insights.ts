import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { readingTimeMinutes } from "@/lib/format";
import { site } from "@/config/site";
import type {
  InsightArticle,
  InsightCategory,
  InsightFrontmatter,
  InsightStatus,
} from "@/types";
import { insightCategories } from "@/types";

const INSIGHTS_DIR = path.join(process.cwd(), "content/insights");

const categories: InsightCategory[] = [...insightCategories];

function isCategory(value: unknown): value is InsightCategory {
  return typeof value === "string" && categories.includes(value as InsightCategory);
}

function isStatus(value: unknown): value is InsightStatus {
  return value === "draft" || value === "published";
}

function parseFrontmatter(data: Record<string, unknown>): InsightFrontmatter {
  if (typeof data.title !== "string") throw new Error("Insight missing title");
  if (typeof data.slug !== "string") throw new Error("Insight missing slug");
  if (typeof data.date !== "string") throw new Error("Insight missing date");
  if (!isCategory(data.category)) throw new Error("Insight has invalid category");
  if (typeof data.excerpt !== "string") throw new Error("Insight missing excerpt");
  if (typeof data.featured !== "boolean") throw new Error("Insight missing featured");
  if (!isStatus(data.status)) throw new Error("Insight has invalid status");

  return {
    title: data.title,
    slug: data.slug,
    date: data.date,
    category: data.category,
    excerpt: data.excerpt,
    featured: data.featured,
    status: data.status,
    author:
      typeof data.author === "string" ? data.author : site.founder.displayName,
    sources: Array.isArray(data.sources)
      ? data.sources.filter((item): item is string => typeof item === "string")
      : [],
  };
}

export function getInsightArticles(): InsightArticle[] {
  if (!fs.existsSync(INSIGHTS_DIR)) return [];

  return fs
    .readdirSync(INSIGHTS_DIR)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(INSIGHTS_DIR, file), "utf8");
      const parsed = matter(raw);
      const frontmatter = parseFrontmatter(parsed.data);
      return {
        ...frontmatter,
        content: parsed.content,
        readingTimeMinutes: readingTimeMinutes(parsed.content),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPublishedInsights(): InsightArticle[] {
  if (!site.launch.insightsPublishingEnabled) return [];
  return getInsightArticles().filter((article) => article.status === "published");
}

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return getPublishedInsights().find((article) => article.slug === slug);
}
