import type { WorkflowTemplate } from "../types/workflowTemplate";

export const workflowTemplates: WorkflowTemplate[] = [
  { id: "template-enquiry-to-quote", title: "Enquiry to quote", description: "Reads a client enquiry, prices it from the rate sheet and sends the draft for approval.", category: "quoting", iconName: "quotation", toolIconName: "mail", stepCount: 5, agentCount: 2 },
  { id: "template-repair-quote", title: "Dry-dock repair quote", description: "Turns a repair list into priced line items with labour hours per trade.", category: "quoting", iconName: "sheet", toolIconName: "sheet", stepCount: 4, agentCount: 1 },
  { id: "template-tender-to-bid", title: "Tender to bid", description: "Scores new tenders, shortlists the best fits and drafts the bid checklist.", category: "tenders", iconName: "tender", toolIconName: "globe", stepCount: 6, agentCount: 2 },
  { id: "template-tender-digest", title: "Morning tender digest", description: "Reads each portal at 7 AM and sends a short list of new tenders.", category: "tenders", iconName: "news", toolIconName: "mail", stepCount: 3, agentCount: 1 },
  { id: "template-drawing-check", title: "Drawing to rule check", description: "Checks a new drawing revision against the hull rules and asks for sign-off.", category: "compliance", iconName: "hull", toolIconName: "drawing", stepCount: 5, agentCount: 2 },
  { id: "template-stability-check", title: "Stability booklet review", description: "Compares the stability booklet against the intact stability criteria.", category: "compliance", iconName: "scale", toolIconName: "book", stepCount: 4, agentCount: 1 },
  { id: "template-weekly-report", title: "Weekly project report", description: "Collects quotes, tenders and findings for each vessel into one report.", category: "reporting", iconName: "chart", toolIconName: "folder", stepCount: 3, agentCount: 1 },
  { id: "template-client-update", title: "Client status update", description: "Drafts a status mail for each client from this week's runs.", category: "reporting", iconName: "message", toolIconName: "mail", stepCount: 3, agentCount: 1 },
];
