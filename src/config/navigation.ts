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
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const primaryCta = {
  href: "/discuss-your-business",
  label: "Discuss Your Business",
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
    { href: "/work", label: "Work" },
    { href: "/approach", label: "Approach" },
    { href: "/partnerships", label: "For Agencies" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ],
} as const;
