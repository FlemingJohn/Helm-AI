import type { AgentProduct } from "../interfaces/agents";

export const agentProducts: AgentProduct[] = [
  {
    id: "quotation-copilot",
    name: "Quotation Copilot",
    iconName: "quotation",
    summary: "Turns an enquiry into a priced quotation using your latest material rate sheet.",
    outcomes: ["Line items with material and labour", "Margin you can adjust before sending", "Version history for every revision"],
    studioPath: "/studio/quotations",
  },
  {
    id: "tender-scout",
    name: "Tender Scout",
    iconName: "tender",
    summary: "Reads tender portals every morning and shortlists the ones that fit your work.",
    outcomes: ["Fit score with reasons", "Closing dates at a glance", "Documents each bid needs"],
    studioPath: "/studio/tenders",
  },
  {
    id: "hull-rule-check",
    name: "Hull Rule Check",
    iconName: "hull",
    summary: "Checks hull and structure drawings against the class rule book, clause by clause.",
    outcomes: ["Required against actual values", "Severity for every finding", "Report ready for sign-off"],
    studioPath: "/studio/hull-checks",
  },
];
