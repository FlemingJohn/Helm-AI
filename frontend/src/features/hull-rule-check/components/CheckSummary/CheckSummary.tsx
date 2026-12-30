import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { getApprovalStatusLabel, getApprovalStatusTone } from "../../../../shared/formatters/formatApprovalStatus";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { CheckSummaryProps } from "../../interfaces/hullRuleCheck";
import "../../styles/CheckSummary.css";

export const CheckSummary = ({ complianceCheck, vessel, findingCounts }: CheckSummaryProps) => (
  <section className="check-summary">
    <div className="check-summary-document">
      <p className="text-eyebrow">Drawing</p>
      <p className="check-summary-value">{complianceCheck.documentName}</p>
      <p className="check-summary-detail">
        {vessel?.name ?? "No vessel"} · {complianceCheck.ruleBookName}
      </p>
    </div>
    <div className="check-summary-count check-summary-count-failing">
      <p className="check-summary-count-value">{findingCounts.failing}</p>
      <p className="text-eyebrow">Failing</p>
    </div>
    <div className="check-summary-count check-summary-count-passing">
      <p className="check-summary-count-value">{findingCounts.passing}</p>
      <p className="text-eyebrow">Passing</p>
    </div>
    <div className="check-summary-signoff">
      <StatusBadge label={getApprovalStatusLabel(complianceCheck.status)} tone={getApprovalStatusTone(complianceCheck.status)} />
      <p className="check-summary-detail">
        Sign-off: {complianceCheck.signOffBy} · checked {formatDate(complianceCheck.checkedOn)}
      </p>
    </div>
  </section>
);
