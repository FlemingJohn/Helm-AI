import { StatField } from "../../../../shared/components/StatField/StatField";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { FindingDetailProps } from "../../interfaces/hullRuleCheck";
import "../../styles/FindingDetail.css";

export const FindingDetail = ({ finding }: FindingDetailProps) => (
  <section className={finding.isPassing ? "finding-detail finding-detail-passing" : "finding-detail finding-detail-failing"} aria-label="Selected finding">
    <p className="finding-detail-title">
      <span className="finding-detail-number">{finding.number}</span>
      {finding.itemChecked}
    </p>
    <div className="finding-detail-values">
      <StatField isMono label="Required" value={finding.requiredValue} />
      <StatField isMono label="On drawing" value={finding.actualValue} tone={finding.isPassing ? "default" : "negative"} />
    </div>
    <p className="finding-detail-suggestion">
      <StudioIcon name={finding.isPassing ? "check" : "lightbulb"} size={14} />
      {finding.suggestion}
    </p>
    <p className="finding-detail-clause">{finding.clauseReference}</p>
  </section>
);
