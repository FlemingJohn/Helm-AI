import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { StatCard } from "../../../../shared/components/StatCard/StatCard";
import { formatCompactRupees } from "../../../../shared/formatters/formatRupees";
import type { TenderStatsProps } from "../../interfaces/tenderScout";

export const TenderStats = ({ summary }: TenderStatsProps) => (
  <CardGrid layout="four-columns">
    <StatCard iconName="spark" iconTone="trigger" label="New to review" value={String(summary.newCount)} caption="Found on the portals this week" />
    <StatCard iconName="clock" iconTone="condition" label="Closing in 10 days" value={String(summary.closingSoonCount)} caption="Decide bid or no bid first" />
    <StatCard iconName="chart" iconTone="positive" label="In your pipeline" value={formatCompactRupees(summary.pipelineValueInRupees)} caption="Shortlisted and bidding" />
    <StatCard iconName="graph" iconTone="agent" label="Average fit" value={String(summary.averageFitScore)} caption="Scored against your past projects" />
  </CardGrid>
);
