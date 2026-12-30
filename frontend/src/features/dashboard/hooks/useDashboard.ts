import { useMemo } from "react";
import { formatCompactRupees } from "../../../shared/formatters/formatRupees";
import { approvalItems } from "../../../shared/mock-data/approvals";
import { dashboardSummary } from "../../../shared/mock-data/dashboardSummary";
import { workflowRuns } from "../../../shared/mock-data/workflowRuns";
import type { SummaryStat } from "../interfaces/dashboard";

export const useDashboard = () => {
  const stats = useMemo<SummaryStat[]>(() => {
    const winRate = Math.round((dashboardSummary.quotesWonThisMonth / dashboardSummary.quotesSentThisMonth) * 100);
    const findingCounts = Object.values(dashboardSummary.openFindingsBySeverity);
    const openFindingCount = findingCounts.reduce((total, count) => total + count, 0);

    return [
      { id: "quotes-sent", label: "Quotes sent", value: String(dashboardSummary.quotesSentThisMonth), detail: "This month" },
      { id: "win-rate", label: "Win rate", value: `${winRate}%`, detail: `${dashboardSummary.quotesWonThisMonth} won this month` },
      { id: "pipeline", label: "Tender pipeline", value: formatCompactRupees(dashboardSummary.tenderPipelineValueInRupees), detail: "Shortlisted and bidding" },
      { id: "findings", label: "Open findings", value: String(openFindingCount), detail: `${dashboardSummary.openFindingsBySeverity.critical} critical` },
    ];
  }, []);

  const waitingApprovals = useMemo(
    () => approvalItems.filter((approvalItem) => approvalItem.status === "waiting_for_approval"),
    [],
  );

  return { stats, waitingApprovals, recentRuns: workflowRuns };
};
