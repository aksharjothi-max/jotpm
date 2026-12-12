export type NavChild = {
  href: string;
  label: string;
  description: string;
};

export type NavItem = {
  href: string;
  label: string;
  children?: NavChild[];
};

export const primaryNavigation: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Services",
    children: [
      {
        href: "/services/business-consulting",
        label: "Business Consulting",
        description: "Process, planning, and operating model work.",
      },
      {
        href: "/services/data-analytics",
        label: "Data & Analytics",
        description: "Reporting, KPIs, and decision support.",
      },
      {
        href: "/services/digital-development",
        label: "Digital Development",
        description: "Websites, portals, and digital journeys.",
      },
      {
        href: "/services/automation-technology",
        label: "Automation & Technology",
        description: "Workflows, systems, and practical tooling.",
      },
    ],
  },
  { href: "/approach", label: "Our Approach" },
  { href: "/work", label: "Our Work" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/contact", label: "Contact" },
];

export const primaryCta = {
  href: "/contact",
  label: "Discuss a Business Challenge",
} as const;

export const footerNavigation = {
  services: [
    { href: "/services/business-consulting", label: "Business Consulting" },
    { href: "/services/data-analytics", label: "Data & Analytics" },
    { href: "/services/digital-development", label: "Digital Development" },
    { href: "/services/automation-technology", label: "Automation & Technology" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/approach", label: "Our Approach" },
    { href: "/work", label: "Our Work" },
    { href: "/partnerships", label: "Partnerships" },
    { href: "/contact", label: "Contact" },
  ],
  insights: [{ href: "/insights", label: "Insights" }],
  legal: [
    { href: "/privacy", label: "Privacy policy" },
    { href: "/terms", label: "Terms" },
  ],
} as const;
