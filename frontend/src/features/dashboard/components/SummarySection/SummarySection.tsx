import type { SummarySectionProps } from "../../interfaces/dashboard";
import { StatTile } from "./StatTile";
import "../../styles/SummarySection.css";

export const SummarySection = ({ stats }: SummarySectionProps) => (
  <section className="summary-section">
    {stats.map((stat) => (
      <StatTile key={stat.id} stat={stat} />
    ))}
  </section>
);
