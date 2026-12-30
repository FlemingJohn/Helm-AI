import type { AgentProduct } from "../interfaces/agents";

export const agentProducts: AgentProduct[] = [
  {
    id: "quotation-copilot",
    numberLabel: "01",
    name: "Quotation Copilot",
    iconName: "quotation",
    summary: "Turns an enquiry into a priced quotation from your latest rate sheet, ready for sign-off.",
    studioPath: "/studio/quotations",
    secondaryLabel: "For estimators",
    tone: "wine",
    illustrationName: "quotation",
  },
  {
    id: "tender-scout",
    numberLabel: "02",
    name: "Tender Scout",
    iconName: "tender",
    summary: "Reads the tender portals every morning and shortlists the ones that fit your work.",
    studioPath: "/studio/tenders",
    secondaryLabel: "For bid teams",
    tone: "teal",
    illustrationName: "tender",
  },
  {
    id: "hull-rule-check",
    numberLabel: "03",
    name: "Hull Rule Check",
    iconName: "hull",
    summary: "Checks hull and structure drawings against the rule book, clause by clause.",
    studioPath: "/studio/hull-checks",
    secondaryLabel: "For naval architects",
    tone: "steel",
    illustrationName: "hull",
  },
];
