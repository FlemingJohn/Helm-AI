import type { FindingListProps } from "../../interfaces/hullRuleCheck";
import { FindingCard } from "./FindingCard";
import "../../styles/FindingList.css";

export const FindingList = ({ findings, showFailingOnly, onToggleFailingOnly }: FindingListProps) => (
  <section className="finding-list">
    <header className="finding-list-header">
      <h2 className="finding-list-title">Findings</h2>
      <label className="finding-list-toggle">
        <input type="checkbox" checked={showFailingOnly} onChange={onToggleFailingOnly} />
        Show failing only
      </label>
    </header>
    <div className="finding-list-items">
      {findings.map((finding) => (
        <FindingCard key={finding.id} finding={finding} />
      ))}
    </div>
  </section>
);
