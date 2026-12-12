import type { ServiceDivision } from "@/types";

export const services: ServiceDivision[] = [
  {
    number: "01",
    slug: "business-consulting",
    href: "/services/business-consulting",
    name: "Business Consulting",
    shortName: "Consulting",
    summary:
      "Clarify how the business actually operates, where work gets stuck, and which changes are worth making.",
    capabilities: [
      "Business process analysis",
      "Operational assessments",
      "Process improvement",
      "Business strategy",
      "Financial and operational planning",
      "Performance measurement",
      "Technology needs assessments",
    ],
  },
  {
    number: "02",
    slug: "data-analytics",
    href: "/services/data-analytics",
    name: "Data & Analytics",
    shortName: "Analytics",
    summary:
      "Turn scattered operational data into reporting that leaders can use to make decisions.",
    capabilities: [
      "Business intelligence dashboards",
      "Revenue and profitability analysis",
      "KPI development",
      "Data visualization",
      "Financial reporting",
      "Data consolidation",
      "Operational analytics",
      "Reporting automation",
    ],
  },
  {
    number: "03",
    slug: "digital-development",
    href: "/services/digital-development",
    name: "Digital Development",
    shortName: "Digital",
    summary:
      "Build and modernize websites, inquiry systems, and digital customer journeys that support the business.",
    capabilities: [
      "Professional business websites",
      "Website modernization",
      "E-commerce solutions",
      "Customer inquiry systems",
      "Responsive digital experiences",
      "Website integrations",
      "Digital customer journeys",
      "Website maintenance and improvements",
    ],
  },
  {
    number: "04",
    slug: "automation-technology",
    href: "/services/automation-technology",
    name: "Automation & Technology",
    shortName: "Automation",
    summary:
      "Reduce repetitive work and connect systems when the operating model is ready for it.",
    capabilities: [
      "Workflow automation",
      "CRM implementation and integration",
      "Internal business systems",
      "Custom business applications",
      "Customer portals",
      "Database integrations",
      "Scheduling and booking systems",
      "Repetitive administrative task automation",
      "Practical AI-enabled business solutions",
    ],
  },
];

export function getService(slug: string): ServiceDivision | undefined {
  return services.find((service) => service.slug === slug);
}
