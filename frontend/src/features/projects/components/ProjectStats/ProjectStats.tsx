import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { StatCard } from "../../../../shared/components/StatCard/StatCard";
import { formatCompactRupees } from "../../../../shared/formatters/formatRupees";
import type { ProjectStatsProps } from "../../interfaces/projects";

export const ProjectStats = ({ summary }: ProjectStatsProps) => (
  <CardGrid layout="four-columns">
    <StatCard iconName="anchor" label="Active projects" value={String(summary.activeCount)} caption="One for each vessel or client job" />
    <StatCard iconName="chart" label="Work in hand" value={formatCompactRupees(summary.openValueInRupees)} caption="Quotes and bids across projects" />
    <StatCard iconName="quotation" label="With quotes" value={String(summary.waitingCount)} caption="Projects that have a quote open" />
    <StatCard iconName="alert" label="Open findings" value={String(summary.openFindingCount)} caption="From rule checks not yet fixed" />
  </CardGrid>
);
