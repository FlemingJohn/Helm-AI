import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import type { StatusTone } from "../../../../shared/interfaces/statusBadge";
import type { FindingSeverity } from "../../../../shared/types/compliance";
import type { FindingCardProps } from "../../interfaces/hullRuleCheck";

const severityTones: Record<FindingSeverity, StatusTone> = {
  critical: "negative",
  major: "warning",
  minor: "neutral",
};

export const FindingCard = ({ finding }: FindingCardProps) => {
  const severityLabel = finding.severity.charAt(0).toUpperCase() + finding.severity.slice(1);
  const resultClassName = finding.isPassing ? "finding-card finding-card-passing" : "finding-card finding-card-failing";

  return (
    <article className={resultClassName}>
      <div className="finding-card-header">
        <h3 className="finding-card-title">{finding.itemChecked}</h3>
        <div className="finding-card-badges">
          <StatusBadge label={severityLabel} tone={severityTones[finding.severity]} />
          <StatusBadge label={finding.isPassing ? "Passes" : "Fails"} tone={finding.isPassing ? "positive" : "negative"} />
        </div>
      </div>
      <div className="finding-card-values">
        <div>
          <p className="text-eyebrow">Required</p>
          <p className="finding-card-value">{finding.requiredValue}</p>
        </div>
        <div>
          <p className="text-eyebrow">On drawing</p>
          <p className="finding-card-value finding-card-actual">{finding.actualValue}</p>
        </div>
        <div>
          <p className="text-eyebrow">Clause</p>
          <p className="finding-card-value">{finding.clauseReference}</p>
        </div>
      </div>
    </article>
  );
};
