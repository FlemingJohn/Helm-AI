import type { UsageQuota } from "../types/usage";

export const usageQuotas: UsageQuota[] = [
  { id: "quota-runs", name: "Workflow runs", quota: 500, used: 86, unit: "runs" },
  { id: "quota-pages", name: "Pages read", quota: 20000, used: 4310, unit: "pages" },
  { id: "quota-tenders", name: "Tender portals", quota: 5, used: 2, unit: "portals" },
  { id: "quota-seats", name: "Seats", quota: 10, used: 4, unit: "seats" },
];
