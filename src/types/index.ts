export type ServiceSlug =
  | "business-consulting"
  | "data-analytics"
  | "digital-development"
  | "automation-technology";

export type ServiceDivision = {
  number: string;
  slug: ServiceSlug;
  href: string;
  name: string;
  shortName: string;
  summary: string;
  capabilities: string[];
};

export type WorkKind =
  | "demonstration"
  | "client"
  | "internal"
  | "case-study"
  | "research";

export type WorkProject = {
  slug: string;
  href: string;
  title: string;
  kind: WorkKind;
  featured: boolean;
  summary: string;
  problem: string;
  solution: string;
  technicalApproach: string;
  businessValue: string;
  capabilities: string[];
  previewImage: string;
  previewAlt: string;
  ctaLabel: string;
  syntheticDisclosure: string;
};

export const insightCategories = [
  "Business Strategy",
  "Operations",
  "Business Intelligence",
  "Digital Transformation",
  "Technology",
  "Automation",
  "Small Business Research",
] as const;

export type InsightCategory = (typeof insightCategories)[number];

export type InsightStatus = "draft" | "published";

export type InsightFrontmatter = {
  title: string;
  slug: string;
  date: string;
  category: InsightCategory;
  excerpt: string;
  featured: boolean;
  status: InsightStatus;
  author: string;
  sources: string[];
};

export type InsightArticle = InsightFrontmatter & {
  content: string;
  readingTimeMinutes: number;
};
