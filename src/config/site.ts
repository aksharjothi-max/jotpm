export const brandColors = {
  midnightNavy: "#101C2C",
  deepSlate: "#19283A",
  secondaryNavy: "#25364D",
  mutedChampagneGold: "#B9A47E",
  secondaryText: "#B2BECE",
  primaryText: "#F5F7FA",
  border: "#354355",
  lightBackground: "#F7F8FA",
} as const;

export const launch = {
  indexingEnabled: false,
  contactSubmissionsEnabled: false,
  insightsPublishingEnabled: false,
  termsApproved: false,
  privacyApproved: false,
} as const;

export const site = {
  name: "JotPM Consulting",
  shortName: "JotPM",
  tagline: "Strategy. Technology. Performance.",
  description:
    "JotPM Consulting is an independent business and technology consultancy focused on helping organizations improve operational efficiency, strengthen decision-making, and build practical digital solutions.",
  founder: {
    givenName: "Akshar",
    familyName: "Jothi",
    displayName: "Akshar Jothi",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
  },
  social: {
    github: "https://github.com/aksharjothi-max",
    linkedin: "https://linkedin.com/in/aksharjothi",
  },
  launch,
} as const;

export type SiteConfig = typeof site;

export const interestAreas = [
  "Business Consulting",
  "Data & Analytics",
  "Website Development",
  "Automation",
  "Custom Software",
  "Partnerships",
  "Other",
] as const;

export type InterestArea = (typeof interestAreas)[number];
