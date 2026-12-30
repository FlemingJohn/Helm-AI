import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { Tag } from "../../../../shared/components/Tag/Tag";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { CheckSummaryProps } from "../../interfaces/hullRuleCheck";
import "../../styles/CheckSummary.css";

export const CheckSummary = ({ complianceCheck, vessel, findingCounts }: CheckSummaryProps) => (
  <section className="check-summary" aria-label="Check summary">
    <div className="check-summary-document">
      <IconTile iconName="drawing" tone="trigger" isTinted />
      <div className="check-summary-document-text">
        <p className="check-summary-file">{complianceCheck.documentName}</p>
        <p className="check-summary-detail">
          {vessel?.name ?? "No vessel"} · {complianceCheck.ruleBookName}
        </p>
      </div>
    </div>
    <div className="check-summary-counts">
      <span className="check-summary-result check-summary-result-failing">
        <StudioIcon name="alert" size={14} />
        {findingCounts.failing} failing
      </span>
      <Tag label={`${findingCounts.critical} critical`} tone="negative" />
      <Tag label={`${findingCounts.major} major`} tone="warning" />
      <Tag label={`${findingCounts.minor} minor`} />
      <span className="check-summary-divider" />
      <span className="check-summary-result check-summary-result-passing">
        <StudioIcon name="check" size={14} />
        {findingCounts.passing} passing
      </span>
    </div>
    <p className="check-summary-detail">
      Checked {formatDate(complianceCheck.checkedOn)} · sign-off by {complianceCheck.signOffBy}
    </p>
  </section>
);
