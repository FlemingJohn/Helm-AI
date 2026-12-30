import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { StatCard } from "../../../../shared/components/StatCard/StatCard";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { RunStatsProps } from "../../interfaces/workflowRun";

export const RunStats = ({ summary }: RunStatsProps) => (
  <CardGrid layout="four-columns">
    <StatCard iconName="play" iconTone="action" label="Running" value={String(summary.runningCount)} caption="Agents working right now" />
    <StatCard
      iconName="shield"
      iconTone="approval"
      label="Waiting for approval"
      value={String(summary.waitingCount)}
      caption={summary.oldestWaitingName ? `Oldest: ${summary.oldestWaitingName}` : "Nothing waiting"}
    />
    <StatCard iconName="check" iconTone="positive" label="Done today" value={String(summary.doneTodayCount)} caption={`${formatRupees(summary.spentTodayInRupees)} spent today`} />
    <StatCard
      iconName="alert"
      iconTone="negative"
      label="Failed"
      value={String(summary.failedCount)}
      caption={summary.failedRunName ? `${summary.failedRunName} needs a retry` : "No failures"}
    />
  </CardGrid>
);
