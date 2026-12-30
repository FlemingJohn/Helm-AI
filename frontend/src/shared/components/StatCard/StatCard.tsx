import type { StatCardProps } from "../../interfaces/statCard";
import { IconTile } from "../IconTile/IconTile";
import "../../styles/StatCard.css";

export const StatCard = ({ iconName, label, value, caption }: StatCardProps) => (
  <article className="stat-card">
    <p className="stat-card-label">
      <IconTile iconName={iconName} size="small" />
      <span className="stat-card-label-text" title={label}>
        {label}
      </span>
    </p>
    <p className="stat-card-value">{value}</p>
    {caption ? <p className="stat-card-caption">{caption}</p> : null}
  </article>
);
