import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { StatCard } from "../../../../shared/components/StatCard/StatCard";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import { runStatTrends } from "../../../../shared/mock-data/statTrends";
import type { RunStatsProps } from "../../interfaces/workflowRun";

export const RunStats = ({ summary }: RunStatsProps) => (
  <CardGrid layout="four-columns">
    <StatCard iconName="play" label="Running" value={String(summary.runningCount)} caption="Agents working right now" trend={runStatTrends.running} />
    <StatCard
      iconName="shield"
      label="Waiting for approval"
      value={String(summary.waitingCount)}
      caption={summary.oldestWaitingName ? `Oldest: ${summary.oldestWaitingName}` : "Nothing waiting"}
      trend={runStatTrends.waiting}
    />
    <StatCard iconName="check" label="Done today" value={String(summary.doneTodayCount)} caption={`${formatRupees(summary.spentTodayInRupees)} spent today`} trend={runStatTrends.doneToday} />
    <StatCard
      iconName="alert"
      label="Failed"
      value={String(summary.failedCount)}
      caption={summary.failedRunName ? `${summary.failedRunName} needs a retry` : "No failures"}
      trend={runStatTrends.failed}
    />
  </CardGrid>
);
