import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { StatCard } from "../../../../shared/components/StatCard/StatCard";
import { formatCompactRupees } from "../../../../shared/formatters/formatRupees";
import { tenderStatTrends } from "../../../../shared/mock-data/statTrends";
import type { TenderStatsProps } from "../../interfaces/tenderScout";

export const TenderStats = ({ summary }: TenderStatsProps) => (
  <CardGrid layout="four-columns">
    <StatCard iconName="spark" label="New to review" value={String(summary.newCount)} caption="Found on the portals this week" trend={tenderStatTrends.newToReview} />
    <StatCard iconName="clock" label="Closing in 10 days" value={String(summary.closingSoonCount)} caption="Decide bid or no bid first" trend={tenderStatTrends.closingSoon} />
    <StatCard iconName="chart" label="In your pipeline" value={formatCompactRupees(summary.pipelineValueInRupees)} caption="Shortlisted and bidding" trend={tenderStatTrends.pipeline} />
    <StatCard iconName="graph" label="Average fit" value={String(summary.averageFitScore)} caption="Scored against your past projects" percent={summary.averageFitScore} />
  </CardGrid>
);
