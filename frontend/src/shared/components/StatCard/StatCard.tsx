import type { StatCardProps } from "../../interfaces/statCard";
import { IconTile } from "../IconTile/IconTile";
import { StatBars } from "../StatChart/StatBars";
import { StatRing } from "../StatChart/StatRing";
import "../../styles/StatCard.css";

export const StatCard = ({ iconName, label, value, caption, trend, percent }: StatCardProps) => (
  <article className="stat-card">
    <p className="stat-card-label">
      <IconTile iconName={iconName} size="small" />
      <span className="stat-card-label-text" title={label}>
        {label}
      </span>
    </p>
    <p className="stat-card-value">{value}</p>
    {caption ? <p className="stat-card-caption">{caption}</p> : null}
    {percent !== undefined ? (
      <span className="stat-card-chart">
        <StatRing label={`${label}: ${percent} of 100`} percent={percent} />
      </span>
    ) : null}
    {percent === undefined && trend ? (
      <span className="stat-card-chart">
        <StatBars label={`${label} over the last ${trend.length} days`} values={trend} />
      </span>
    ) : null}
  </article>
);
