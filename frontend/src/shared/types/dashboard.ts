import type { FindingSeverity } from "./compliance";

export interface DashboardSummary {
  quotesSentThisMonth: number;
  quotesWonThisMonth: number;
  tenderPipelineValueInRupees: number;
  openFindingsBySeverity: Record<FindingSeverity, number>;
}
