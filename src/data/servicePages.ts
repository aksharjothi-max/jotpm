import type { ServiceSlug } from "@/types";

export type FaqItem = { question: string; answer: string };

export type ServicePageContent = {
  slug: ServiceSlug;
  heroEyebrow: string;
  heroTitle: string;
  heroBody: string;
  challengesTitle: string;
  challenges: { title: string; body: string }[];
  usesTitle: string;
  uses: { title: string; body: string }[];
  methodTitle: string;
  method: { title: string; body: string }[];
  demoTitle: string;
  demoBody: string;
  demoHref: string;
  demoLabel: string;
  faqs: FaqItem[];
};

export const servicePages: Record<ServiceSlug, ServicePageContent> = {
  "business-consulting": {
    slug: "business-consulting",
    heroEyebrow: "01 — Business consulting",
    heroTitle: "See the operation clearly before changing it.",
    heroBody:
      "Most stalled initiatives begin with a solution already chosen. Consulting work here starts with how work actually moves, who owns it, and which constraints are real.",
    challengesTitle: "Typical starting conditions",
    challenges: [
      {
        title: "Growth that outpaced the operating model",
        body: "Volume increased, but roles, handoffs, and planning cadence did not. Work still happens, just less predictably.",
      },
      {
        title: "Strategy that never reaches the week",
        body: "Plans exist in decks. Daily work is still driven by inboxes, exceptions, and individual heroics.",
      },
      {
        title: "Tools purchased ahead of process",
        body: "Software is in place, yet the underlying workflow was never defined, so the tool becomes another place to improvise.",
      },
    ],
    usesTitle: "Example engagements",
    uses: [
      {
        title: "Operating assessment",
        body: "A structured review of current processes, decision rights, and performance measures, with a ranked set of improvements.",
      },
      {
        title: "Planning cadence",
        body: "A practical rhythm for financial and operational planning that a small leadership team can actually keep.",
      },
      {
        title: "Technology needs assessment",
        body: "A recommendation of what to keep, integrate, or replace—after the process is understood, not before.",
      },
    ],
    methodTitle: "How the work is sequenced",
    method: [
      { title: "Frame", body: "Agree on the decision the work needs to support." },
      { title: "Observe", body: "Map the current path of a real piece of work, including unofficial steps." },
      { title: "Diagnose", body: "Separate root causes from symptoms and tool complaints." },
      { title: "Recommend", body: "Propose the smallest change that improves the constraint." },
    ],
    demoTitle: "Related demonstration",
    demoBody:
      "The client portal demonstration shows how an engagement can stay inspectable: milestones, tasks, and artifacts in one place.",
    demoHref: "/work/client-portal",
    demoLabel: "Open client portal demo",
    faqs: [
      {
        question: "Do you replace the leadership team’s judgment?",
        answer:
          "No. The work is to make the operation legible so those decisions are better informed.",
      },
      {
        question: "Is this only for large companies?",
        answer:
          "No. The same issues appear in small and midsized firms; the artifacts are simply lighter.",
      },
      {
        question: "Will this produce a long report and stop?",
        answer:
          "Assessment is a starting point. Implementation is scoped only when it is the right next step.",
      },
    ],
  },
  "data-analytics": {
    slug: "data-analytics",
    heroEyebrow: "02 — Data & analytics",
    heroTitle: "Reporting should reconcile, not decorate.",
    heroBody:
      "Dashboards fail when metrics are undefined, sources disagree, or the audience cannot trace a total back to activity. Analytics work here is about definitions, consolidation, and a view leadership can interrogate.",
    challengesTitle: "Why reporting often disappoints",
    challenges: [
      {
        title: "Multiple versions of the same number",
        body: "Finance, operations, and delivery each close the month differently. Meetings become reconciliation sessions.",
      },
      {
        title: "Lag that makes the pack historical",
        body: "If a report takes two weeks to assemble, it describes a business that has already moved.",
      },
      {
        title: "Charts without an operating question",
        body: "Visuals accumulate. Few of them change a staffing, pricing, or pipeline decision.",
      },
    ],
    usesTitle: "Example uses",
    uses: [
      {
        title: "Profitability by segment",
        body: "Revenue is rarely the hard part. Contribution by service line, customer type, or project type usually is.",
      },
      {
        title: "KPI dictionary",
        body: "A short, owned set of measures with formulas, sources, and refresh cadence.",
      },
      {
        title: "Reporting automation",
        body: "Replace copy-paste packs with a repeatable pipeline from source systems to a reviewable view.",
      },
    ],
    methodTitle: "A measurement sequence",
    method: [
      { title: "Question", body: "Name the decision the metric is supposed to inform." },
      { title: "Source", body: "Identify the system of record and the gaps." },
      { title: "Define", body: "Write the formula, grain, and exclusions." },
      { title: "View", body: "Build only the visuals that serve that definition." },
    ],
    demoTitle: "Related demonstration",
    demoBody:
      "The business performance dashboard is built from synthetic transactions. Filters recompute KPIs from the same records so totals stay reconcilable.",
    demoHref: "/work/business-intelligence-dashboard",
    demoLabel: "Open performance dashboard",
    faqs: [
      {
        question: "Do you guarantee a financial result?",
        answer:
          "No. Better visibility can support better decisions; it does not, by itself, change revenue or cost.",
      },
      {
        question: "Do we need a data warehouse first?",
        answer:
          "Not always. Many firms can start by consolidating a few reliable extracts and tightening definitions.",
      },
      {
        question: "Will this replace the finance function?",
        answer:
          "No. The aim is a shared operating view that finance, delivery, and leadership can use together.",
      },
    ],
  },
  "digital-development": {
    slug: "digital-development",
    heroEyebrow: "03 — Digital development",
    heroTitle: "A website is part of the operating system.",
    heroBody:
      "The public site is often the first operational process a customer touches. Development work here treats it as an intake, explanation, and handoff surface—not a brochure to be redesigned for its own sake.",
    challengesTitle: "When the site is working against the business",
    challenges: [
      {
        title: "Inquiries that die in email",
        body: "The form works. Nothing reliable happens after submit, so follow-up depends on whoever saw the message.",
      },
      {
        title: "A site that cannot describe the work",
        body: "Services have changed; the pages have not. Prospects and partners cannot tell what is actually offered.",
      },
      {
        title: "Rebuilds that ignore the journey",
        body: "Visual refresh without clarifying paths for quote, booking, or project onboarding.",
      },
    ],
    usesTitle: "Example uses",
    uses: [
      {
        title: "Professional business website",
        body: "Clear services, accessible structure, and a path to inquire that a small team can handle.",
      },
      {
        title: "Modernization",
        body: "Keep what already works. Replace what blocks mobile use, accessibility, or integration.",
      },
      {
        title: "Customer journeys",
        body: "Connect public pages to the internal tools that fulfill the work.",
      },
    ],
    methodTitle: "Build sequence",
    method: [
      { title: "Purpose", body: "State what the site must do for the business this year." },
      { title: "Content", body: "Write the real services, constraints, and next step." },
      { title: "Structure", body: "Design information architecture and inquiry flow." },
      { title: "Implement", body: "Build, integrate, and leave a maintenance path." },
    ],
    demoTitle: "Related demonstration",
    demoBody:
      "The small-business website demonstration is a fictional field-services firm with its own navigation, services, and quote-request flow.",
    demoHref: "/work/business-website",
    demoLabel: "Open website demonstration",
    faqs: [
      {
        question: "Do we always need a new website?",
        answer:
          "No. Sometimes the current site needs better content, an inquiry path, or an integration—not a rebuild.",
      },
      {
        question: "Do you only build marketing sites?",
        answer:
          "No. The same practice covers portals, inquiry systems, and other digital journeys tied to operations.",
      },
      {
        question: "Will this include ongoing ads or SEO campaigns?",
        answer:
          "Search indexing on this site is currently off, and JotPM is not positioned as a marketing agency. Technical SEO hygiene is part of build quality; campaigns are a separate decision.",
      },
    ],
  },
  "automation-technology": {
    slug: "automation-technology",
    heroEyebrow: "04 — Automation & technology",
    heroTitle: "Automate a stable process, not a confused one.",
    heroBody:
      "Automation pays when the steps, owners, and exceptions are already known. Technology work here prefers connecting systems the business already has, and introduces new software only when the process requires it.",
    challengesTitle: "Signals that the workflow is the constraint",
    challenges: [
      {
        title: "The same update is typed twice",
        body: "Website, inbox, spreadsheet, and CRM each hold a partial version of the same inquiry.",
      },
      {
        title: "Follow-up lives in someone’s head",
        body: "If that person is away, the pipeline stalls. Status is not a system; it is a memory.",
      },
      {
        title: "AI proposed before the process exists",
        body: "Generative tools cannot repair missing assignment rules, bad data, or unclear ownership.",
      },
    ],
    usesTitle: "Example uses",
    uses: [
      {
        title: "Inquiry-to-record workflow",
        body: "Move a validated website inquiry into a CRM record with an owner and a next step.",
      },
      {
        title: "Internal systems",
        body: "Lightweight applications, portals, or scheduling flows that match how the team already works.",
      },
      {
        title: "Practical AI-enabled steps",
        body: "Drafting, classification, or summarization only where a human still owns the decision.",
      },
    ],
    methodTitle: "Automation discipline",
    method: [
      { title: "Map", body: "Write the current sequence, including exceptions." },
      { title: "Stabilize", body: "Remove steps that only exist because of tool gaps." },
      { title: "Connect", body: "Integrate existing systems where they are already fit." },
      { title: "Automate", body: "Script the repetitive remainder and keep an audit path." },
    ],
    demoTitle: "Related demonstrations",
    demoBody:
      "The workflow simulator shows an inquiry moving through seven stages without calling any external system. The CRM demonstration is the workspace on the other side of that handoff.",
    demoHref: "/work/workflow-automation",
    demoLabel: "Open workflow simulator",
    faqs: [
      {
        question: "Will you connect this site to our live CRM?",
        answer:
          "Not from this public website, and not until an approved integration is scoped. Demonstrations here do not transmit records.",
      },
      {
        question: "Do you implement any CRM?",
        answer:
          "Implementation is considered after the workflow is clear. The tool is chosen to fit the process, not the reverse.",
      },
      {
        question: "Is every repetitive task worth automating?",
        answer:
          "No. If volume is low or exceptions are high, a documented checklist can be the right solution.",
      },
    ],
  },
};
