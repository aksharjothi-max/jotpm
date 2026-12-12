export const site = {
  name: "JotPM Consulting",
  shortName: "JotPM",
  legalName: "JotPM Consulting",
  tagline: "Independent business and technology consultancy.",
  description:
    "JotPM Consulting helps small businesses strengthen operations, improve performance, and make better decisions through practical technology.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
  founder: {
    legalName: "Akshar Jothi",
    displayName: "Akshar Jothi",
    role: "Founder",
  },
  contact: {
    email: "JotPMConsulting@gmail.com",
    phone: null as string | null,
    address: null as string | null,
  },
  social: {
    linkedin: "https://www.linkedin.com/in/aksharjothi",
  },
  launch: {
    indexingEnabled: false,
    insightsPublishingEnabled: false,
  },
  brandColors: {
    ink: "#0B1220",
    slate: "#121A2A",
    paper: "#F4F1EA",
    gold: "#C6A15B",
    mist: "#9AA7B8",
    line: "#243044",
  },
} as const;

export type SiteConfig = typeof site;
