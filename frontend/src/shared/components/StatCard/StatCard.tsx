import type { StatCardProps } from "../../interfaces/statCard";
import { IconTile } from "../IconTile/IconTile";
import "../../styles/StatCard.css";

export const StatCard = ({ iconName, iconTone = "neutral", label, value, caption }: StatCardProps) => (
  <article className="stat-card">
    <header className="stat-card-header">
      <span className="stat-card-label">{label}</span>
      <IconTile iconName={iconName} tone={iconTone} size="small" isTinted={iconTone !== "neutral"} />
    </header>
    <p className="stat-card-value">{value}</p>
    {caption ? <p className="stat-card-caption">{caption}</p> : null}
  </article>
);
