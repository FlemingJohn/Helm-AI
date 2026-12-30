import { StatField } from "../../../../shared/components/StatField/StatField";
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
        <StatField label="Required" value={finding.requiredValue} isMono />
        <StatField label="On drawing" value={finding.actualValue} isMono tone={finding.isPassing ? "default" : "negative"} />
        <StatField label="Clause" value={finding.clauseReference} isMono />
      </div>
    </article>
  );
};
