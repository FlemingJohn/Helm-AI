import type { Agent } from "../types/agent";

export const agents: Agent[] = [
  { id: "agent-quotation", name: "Quotation agent", iconName: "quotation", slug: "quotation", description: "Prices an enquiry from your rate sheet", origin: "system", toolCount: 6, skillCount: 2, madeBy: "Made by Helm", runsThisWeek: 14, usedIn: ["Enquiry to quote", "Dry-dock repair quote"] },
  { id: "agent-tender", name: "Tender agent", iconName: "tender", slug: "tender", description: "Scores new tenders against past work", origin: "system", toolCount: 4, skillCount: 1, madeBy: "Made by Helm", runsThisWeek: 7, usedIn: ["Tender to bid", "Morning tender digest"] },
  { id: "agent-hull-rule", name: "Hull rule agent", iconName: "hull", slug: "hull-rule", description: "Checks drawings against hull rules", origin: "system", toolCount: 5, skillCount: 3, madeBy: "Made by Helm", runsThisWeek: 5, usedIn: ["Drawing to rule check"] },
  { id: "agent-report", name: "Report agent", iconName: "book", slug: "report", description: "Writes findings up for sign-off", origin: "system", toolCount: 3, skillCount: 1, madeBy: "Made by Helm", runsThisWeek: 9, usedIn: ["Weekly project report", "Drawing to rule check"] },
  { id: "agent-repair-costing", name: "Repair costing", iconName: "quotation", slug: "repair-costing", description: "Quotes dry-dock repair work (sample)", origin: "custom", toolCount: 6, skillCount: 4, madeBy: "Made by Estimation team", runsThisWeek: 3, usedIn: ["Dry-dock repair quote"] },
];
