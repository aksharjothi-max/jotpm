export const portalProject = {
  name: "Operating reporting workspace",
  clientLabel: "Sample client — demonstration only",
  status: "In progress",
  startDate: "2026-09-08",
  targetDate: "2027-01-16",
  summary:
    "A demonstration engagement to replace a monthly spreadsheet pack with a shared reporting workspace, documented definitions, and a handover plan.",
  progress: 62,
};

export const milestones = [
  { id: "m1", name: "Discovery interviews", date: "2026-09-19", status: "Complete" },
  { id: "m2", name: "Current-state map", date: "2026-10-03", status: "Complete" },
  { id: "m3", name: "Metric definitions", date: "2026-10-24", status: "Complete" },
  { id: "m4", name: "Workspace prototype", date: "2026-11-21", status: "Complete" },
  { id: "m5", name: "Validation with operators", date: "2026-12-12", status: "In progress" },
  { id: "m6", name: "Handover documentation", date: "2027-01-09", status: "Upcoming" },
] as const;

export const tasks = [
  { id: "t1", title: "Confirm gross-margin definition with finance", owner: "Client finance", due: "2026-12-16", status: "Open" },
  { id: "t2", title: "Provide sample export from billing system", owner: "Client operations", due: "2026-12-18", status: "Waiting" },
  { id: "t3", title: "Revise segment mapping", owner: "JotPM", due: "2026-12-19", status: "Open" },
  { id: "t4", title: "Accessibility pass on portal tables", owner: "JotPM", due: "2026-12-22", status: "Open" },
] as const;

export const invoices = [
  { id: "INV-1001", issued: "2026-10-01", amount: 6200, status: "Paid", description: "Discovery and current-state assessment" },
  { id: "INV-1002", issued: "2026-11-01", amount: 7400, status: "Paid", description: "Metric design and prototype build" },
  { id: "INV-1003", issued: "2026-12-01", amount: 7400, status: "Due", description: "Validation cycle" },
] as const;

export const documents = [
  { id: "d1", name: "Current-state process map.pdf", type: "PDF", updated: "2026-10-04" },
  { id: "d2", name: "Metric dictionary.xlsx", type: "Spreadsheet", updated: "2026-10-25" },
  { id: "d3", name: "Prototype walkthrough.md", type: "Notes", updated: "2026-11-22" },
  { id: "d4", name: "Open questions log.docx", type: "Document", updated: "2026-12-08" },
] as const;

export const activity = [
  { id: "a1", date: "2026-12-08", actor: "JotPM", body: "Posted updated open-questions log after the validation workshop." },
  { id: "a2", date: "2026-12-05", actor: "Sample client", body: "Flagged that retainers should be separated from project implementation." },
  { id: "a3", date: "2026-11-21", actor: "JotPM", body: "Shared prototype workspace for internal review." },
  { id: "a4", date: "2026-10-24", actor: "JotPM", body: "Delivered first draft of the metric dictionary." },
] as const;

export const messages = [
  { id: "c1", date: "2026-12-05", from: "Sample client", body: "Can we keep retainers as their own segment in the dashboard?" },
  { id: "c2", date: "2026-12-05", from: "JotPM", body: "Yes. The next build will treat retainers as a first-class segment and keep project work separate." },
  { id: "c3", date: "2026-11-21", from: "JotPM", body: "Prototype is ready. Please review the margin panel against last quarter’s pack." },
] as const;
