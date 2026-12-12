export const pipelineStages = [
  "New inquiry",
  "Qualified",
  "Proposal",
  "Active",
  "Closed",
] as const;

export type PipelineStage = (typeof pipelineStages)[number];

export type CrmNote = {
  id: string;
  date: string;
  body: string;
};

export type CrmRecord = {
  id: string;
  company: string;
  contactName: string;
  email: string;
  source: string;
  stage: PipelineStage;
  status: "Open" | "Waiting" | "Won" | "Declined";
  estimatedValue: number;
  nextFollowUp: string;
  owner: string;
  notes: CrmNote[];
};

export const crmSeed: CrmRecord[] = [
  {
    id: "crm-01",
    company: "Sample Harbor Logistics",
    contactName: "Jordan Hale",
    email: "jordan.hale@example.invalid",
    source: "Website inquiry",
    stage: "New inquiry",
    status: "Open",
    estimatedValue: 18000,
    nextFollowUp: "2026-12-15",
    owner: "Unassigned",
    notes: [
      {
        id: "n-01",
        date: "2026-12-09",
        body: "Asked for help consolidating weekly operations reports currently maintained in three spreadsheets.",
      },
    ],
  },
  {
    id: "crm-02",
    company: "Cedar Demo Manufacturing",
    contactName: "Priya Nunez",
    email: "priya.nunez@example.invalid",
    source: "Referral",
    stage: "Qualified",
    status: "Open",
    estimatedValue: 42000,
    nextFollowUp: "2026-12-16",
    owner: "Founder",
    notes: [
      {
        id: "n-02",
        date: "2026-12-04",
        body: "Current quoting process is email-based. Interested in a structured intake before any software discussion.",
      },
    ],
  },
  {
    id: "crm-03",
    company: "Northwind Sample Retail",
    contactName: "Chris Lang",
    email: "chris.lang@example.invalid",
    source: "Event",
    stage: "Proposal",
    status: "Waiting",
    estimatedValue: 26000,
    nextFollowUp: "2026-12-18",
    owner: "Founder",
    notes: [
      {
        id: "n-03",
        date: "2026-11-22",
        body: "Shared a scoped website modernization outline. Waiting on internal calendar for review.",
      },
    ],
  },
  {
    id: "crm-04",
    company: "Atlas Sample Clinics",
    contactName: "Morgan Ellis",
    email: "morgan.ellis@example.invalid",
    source: "Website inquiry",
    stage: "Active",
    status: "Open",
    estimatedValue: 54000,
    nextFollowUp: "2026-12-13",
    owner: "Founder",
    notes: [
      {
        id: "n-04",
        date: "2026-12-01",
        body: "Discovery complete. Mapping patient-inquiry handoff from website form to internal tracker.",
      },
    ],
  },
  {
    id: "crm-05",
    company: "Brightleaf Demo Foods",
    contactName: "Sam Okonkwo",
    email: "sam.okonkwo@example.invalid",
    source: "LinkedIn",
    stage: "Closed",
    status: "Declined",
    estimatedValue: 12000,
    nextFollowUp: "2027-03-01",
    owner: "Founder",
    notes: [
      {
        id: "n-05",
        date: "2026-10-14",
        body: "Paused. The immediate need was a one-off brochure site; they chose a template builder.",
      },
    ],
  },
  {
    id: "crm-06",
    company: "Riverside Sample Advisors",
    contactName: "Alex Cho",
    email: "alex.cho@example.invalid",
    source: "Partner introduction",
    stage: "Qualified",
    status: "Open",
    estimatedValue: 31000,
    nextFollowUp: "2026-12-20",
    owner: "Founder",
    notes: [
      {
        id: "n-06",
        date: "2026-12-07",
        body: "Accounting firm exploring a white-label dashboard for client monthly packs.",
      },
    ],
  },
  {
    id: "crm-07",
    company: "Fieldstone Demo Construction",
    contactName: "Riley Grant",
    email: "riley.grant@example.invalid",
    source: "Website inquiry",
    stage: "New inquiry",
    status: "Open",
    estimatedValue: 22000,
    nextFollowUp: "2026-12-14",
    owner: "Unassigned",
    notes: [
      {
        id: "n-07",
        date: "2026-12-10",
        body: "Wants scheduling and job-status visibility for a five-person field team.",
      },
    ],
  },
  {
    id: "crm-08",
    company: "Harbor Sample Bookkeeping",
    contactName: "Dana Ivers",
    email: "dana.ivers@example.invalid",
    source: "Referral",
    stage: "Proposal",
    status: "Open",
    estimatedValue: 19000,
    nextFollowUp: "2026-12-17",
    owner: "Founder",
    notes: [
      {
        id: "n-08",
        date: "2026-11-30",
        body: "Discussed replacing a weekly export ritual with a reconciled operating dashboard.",
      },
    ],
  },
  {
    id: "crm-09",
    company: "Summit Demo Education",
    contactName: "Taylor Voss",
    email: "taylor.voss@example.invalid",
    source: "Website inquiry",
    stage: "Active",
    status: "Open",
    estimatedValue: 28000,
    nextFollowUp: "2026-12-12",
    owner: "Founder",
    notes: [
      {
        id: "n-09",
        date: "2026-11-18",
        body: "Inquiry form connected to a shared tracker. Next: status definitions.",
      },
    ],
  },
  {
    id: "crm-10",
    company: "Oakline Sample Interiors",
    contactName: "Jamie Ortiz",
    email: "jamie.ortiz@example.invalid",
    source: "Organic search",
    stage: "Closed",
    status: "Won",
    estimatedValue: 16000,
    nextFollowUp: "2027-01-12",
    owner: "Founder",
    notes: [
      {
        id: "n-10",
        date: "2026-09-02",
        body: "Demonstration close only. Used to show a completed pipeline path; not a commercial result.",
      },
    ],
  },
  {
    id: "crm-11",
    company: "Lumen Sample Energy",
    contactName: "Casey Brooks",
    email: "casey.brooks@example.invalid",
    source: "Event",
    stage: "Qualified",
    status: "Waiting",
    estimatedValue: 47000,
    nextFollowUp: "2026-12-22",
    owner: "Founder",
    notes: [
      {
        id: "n-11",
        date: "2026-12-03",
        body: "Needs a current-state map before any automation conversation.",
      },
    ],
  },
  {
    id: "crm-12",
    company: "Willow Demo Veterinary",
    contactName: "Drew Patel",
    email: "drew.patel@example.invalid",
    source: "Website inquiry",
    stage: "New inquiry",
    status: "Open",
    estimatedValue: 14000,
    nextFollowUp: "2026-12-19",
    owner: "Unassigned",
    notes: [
      {
        id: "n-12",
        date: "2026-12-11",
        body: "Asked whether a new website is required. Current site cannot capture after-hours inquiries.",
      },
    ],
  },
];

export const CRM_STORAGE_KEY = "jotpm-crm-demo-v1";
