import type { Agent } from "../types/agent";

export const agents: Agent[] = [
  { id: "agent-quotation", name: "Quotation agent", slug: "quotation", description: "Reads an enquiry, pulls out the scope and prices it from the rate sheet", origin: "system", toolCount: 6, skillCount: 2, madeBy: "Made by Helm" },
  { id: "agent-tender", name: "Tender agent", slug: "tender", description: "Reads tender portals every morning and scores each tender against past work", origin: "system", toolCount: 4, skillCount: 1, madeBy: "Made by Helm" },
  { id: "agent-hull-rule", name: "Hull rule agent", slug: "hull-rule", description: "Checks drawings and calculations against the hull and structure rules", origin: "system", toolCount: 5, skillCount: 3, madeBy: "Made by Helm" },
  { id: "agent-report", name: "Report agent", slug: "report", description: "Writes findings and quotes up as documents ready for sign-off", origin: "system", toolCount: 3, skillCount: 1, madeBy: "Made by Helm" },
  { id: "agent-repair-costing", name: "Repair costing", slug: "repair-costing", description: "A quotation agent tuned for dry-dock repair work (sample)", origin: "custom", toolCount: 6, skillCount: 4, madeBy: "Made by Estimation team" },
];
