import type { ProjectSummary } from "../types/project";

export const projectSummaries: ProjectSummary[] = [
  { id: "project-1", vesselId: "vessel-1", stage: "Repair quote", quotationCount: 2, tenderCount: 0, ruleCheckCount: 1, openFindingCount: 3, updatedOn: "2026-12-29" },
  { id: "project-2", vesselId: "vessel-2", stage: "Bid", quotationCount: 0, tenderCount: 1, ruleCheckCount: 0, openFindingCount: 0, updatedOn: "2026-12-28" },
  { id: "project-3", vesselId: "vessel-3", stage: "Basic design", quotationCount: 1, tenderCount: 1, ruleCheckCount: 2, openFindingCount: 1, updatedOn: "2026-12-24" },
];
