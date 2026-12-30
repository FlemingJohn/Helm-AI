import { MetaChipRow } from "../../../../shared/components/MetaChip/MetaChipRow";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { Tag } from "../../../../shared/components/Tag/Tag";
import type { CheckSummaryProps } from "../../interfaces/hullRuleCheck";
import "../../styles/CheckSummary.css";

export const CheckSummary = ({ complianceCheck, findingCounts }: CheckSummaryProps) => (
  <section className="check-summary" aria-label="Check summary">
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
    <MetaChipRow
      label="Rule book and sign-off"
      items={[
        { iconName: "book", label: complianceCheck.ruleBookName },
        { iconName: "user", label: `Sign-off by ${complianceCheck.signOffBy}` },
      ]}
    />
  </section>
);
