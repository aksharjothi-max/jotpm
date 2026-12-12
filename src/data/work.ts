import type { WorkProject } from "@/types";

export const workProjects: WorkProject[] = [
  {
    slug: "business-intelligence-dashboard",
    href: "/work/business-intelligence-dashboard",
    title: "Business Performance Intelligence Dashboard",
    kind: "demonstration",
    featured: true,
    summary:
      "An interactive view of revenue, cost, and profitability using a fully synthetic operating dataset.",
    problem:
      "Leadership reporting is often assembled by hand, which delays insight and makes it hard to trace a headline metric back to the underlying activity.",
    solution:
      "A filterable performance dashboard that derives totals from the same transaction set, so charts, KPIs, and line items stay reconcilable.",
    technicalApproach:
      "Deterministic synthetic transactions are aggregated in the browser. Period and segment filters recompute revenue, expenses, margins, and growth from the same source records.",
    businessValue:
      "Shows how a business can inspect performance without waiting on a static monthly pack, and how definitions can stay consistent across views.",
    syntheticDisclosure:
      "Concept project. All figures are synthetic demonstration data, not results from a client engagement.",
  },
  {
    slug: "customer-management-system",
    href: "/work/customer-management-system",
    title: "Customer Relationship and Workflow Management System",
    kind: "demonstration",
    featured: true,
    summary:
      "A lightweight CRM demonstration for inquiry intake, pipeline tracking, and follow-up.",
    problem:
      "Inquiries stall in inboxes. Status, next actions, and opportunity context are difficult to see across the team.",
    solution:
      "A local CRM workspace with searchable records, a kanban pipeline, and a details panel for notes and follow-up.",
    technicalApproach:
      "React state with optional local storage. No emails are sent, no live CRM is connected, and sample records can be reset.",
    businessValue:
      "Illustrates a practical operating layer for inquiry handling before a business invests in a heavier platform.",
    syntheticDisclosure:
      "Concept project. Customer names, values, and notes are synthetic. Nothing is transmitted off this device.",
  },
  {
    slug: "client-portal",
    href: "/work/client-portal",
    title: "Digital Business and Client Portal",
    kind: "demonstration",
    featured: true,
    summary:
      "A public demonstration of how a client might review milestones, tasks, invoices, and activity.",
    problem:
      "Project updates are scattered across email, files, and meetings, which creates status meetings that exist only to reconstruct the current picture.",
    solution:
      "A single portal view of project progress, outstanding work, sample invoices, documents, and communication history.",
    technicalApproach:
      "Static demonstration data rendered as an application UI. There is no authentication and no private client information.",
    businessValue:
      "Shows how shared visibility can reduce status chasing while keeping the engagement’s artifacts in one place.",
    syntheticDisclosure:
      "Public demonstration only. Not a secure production application and not connected to real client records.",
  },
  {
    slug: "workflow-automation",
    href: "/work/workflow-automation",
    title: "Inquiry-to-Reporting Workflow Simulator",
    kind: "demonstration",
    featured: false,
    summary:
      "A step-through simulation of how a website inquiry can move from capture to internal reporting.",
    problem:
      "Manual handoffs between website, inbox, CRM, and reporting create delay, missed follow-up, and incomplete records.",
    solution:
      "An interactive simulator that walks an inquiry through validation, record creation, assignment, follow-up, tracking, and reporting.",
    technicalApproach:
      "Client-side state machine. Each stage is explained and none of the stages call external systems.",
    businessValue:
      "Makes the operating sequence visible so a business can decide which steps deserve automation and which should stay human.",
    syntheticDisclosure:
      "Simulation only. No emails, CRM writes, or external actions are executed.",
  },
  {
    slug: "business-website",
    href: "/work/business-website",
    title: "Small Business Website Demonstration",
    kind: "demonstration",
    featured: false,
    summary:
      "A sample professional website for a clearly fictional field-services firm, including an inquiry workflow.",
    problem:
      "Many small-business sites describe services but do not give a visitor a clear way to request work or understand what happens next.",
    solution:
      "A responsive marketing site with services, business information, and a quote-request demonstration.",
    technicalApproach:
      "A nested demonstration UI with its own navigation, forms, and mobile menu. Submissions stay inside the demo.",
    businessValue:
      "Shows the baseline a professional site can provide: clarity, accessibility, and a usable inquiry path.",
    syntheticDisclosure:
      "Design and development demonstration. Northline Field Services is a fictional business created for this site.",
  },
];

export function getWorkProject(slug: string): WorkProject | undefined {
  return workProjects.find((project) => project.slug === slug);
}
