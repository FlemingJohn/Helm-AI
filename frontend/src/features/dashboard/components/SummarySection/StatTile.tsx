import type { StatTileProps } from "../../interfaces/dashboard";

export const StatTile = ({ stat }: StatTileProps) => (
  <article className="stat-tile">
    <p className="text-eyebrow">{stat.label}</p>
    <p className="stat-tile-value">{stat.value}</p>
    <p className="stat-tile-detail">{stat.detail}</p>
  </article>
);
