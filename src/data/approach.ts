export const methodologyStages = [
  {
    id: "discover",
    name: "Discover",
    summary:
      "Understand the business, its objectives, current workflows, and constraints.",
  },
  {
    id: "assess",
    name: "Assess",
    summary:
      "Identify root causes, inefficiencies, and opportunities for improvement.",
  },
  {
    id: "implement",
    name: "Implement",
    summary: "Design and implement the simplest appropriate solution.",
  },
  {
    id: "optimize",
    name: "Optimize",
    summary:
      "Evaluate results, refine processes, and support ongoing improvements.",
  },
] as const;

export const detailedRoadmap = [
  {
    step: "01",
    title: "Initial business discovery",
    body: "Clarify objectives, stakeholders, constraints, and what “better” would mean in operational terms.",
  },
  {
    step: "02",
    title: "Current-state assessment",
    body: "Document how work actually happens today, including informal workarounds that official process maps omit.",
  },
  {
    step: "03",
    title: "Process and technology mapping",
    body: "Connect people, process, and systems so gaps, duplicate entry, and handoff failures are visible.",
  },
  {
    step: "04",
    title: "Opportunity identification",
    body: "Rank improvements by business value, effort, risk, and whether existing tools can already support the change.",
  },
  {
    step: "05",
    title: "Solution design",
    body: "Specify the smallest appropriate intervention: process change, reporting, integration, or new software.",
  },
  {
    step: "06",
    title: "Implementation planning",
    body: "Sequence work, owners, data needs, and rollout so delivery does not outrun the operating model.",
  },
  {
    step: "07",
    title: "Development and integration",
    body: "Build or configure only what the plan requires, preferring to improve or connect existing systems when they are fit for purpose.",
  },
  {
    step: "08",
    title: "Testing and validation",
    body: "Confirm that numbers, workflows, and user paths match the intended operating process before handover.",
  },
  {
    step: "09",
    title: "Documentation and handover",
    body: "Leave the business with clear ownership, definitions, and maintenance notes so the solution can be run without the consultant.",
  },
  {
    step: "10",
    title: "Continuous improvement",
    body: "Review what changed, what friction still remains, and which refinements are worth the next cycle.",
  },
] as const;
