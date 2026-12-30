import { Button } from "../../shared/components/Button/Button";
import { PageHeading } from "../../shared/components/PageHeading/PageHeading";
import { CheckSummary } from "./components/CheckSummary/CheckSummary";
import { FindingList } from "./components/FindingList/FindingList";
import { useHullRuleCheck } from "./hooks/useHullRuleCheck";

export const HullRuleCheckPage = () => {
  const { complianceCheck, vessel, findingCounts, visibleFindings, showFailingOnly, toggleFailingOnly } =
    useHullRuleCheck("check-1");

  if (!complianceCheck) {
    return null;
  }

  return (
    <div className="hull-rule-check-page">
      <PageHeading
        eyebrow="Hull Rule Check"
        title="Midship section, revision C"
        description="Each item on the drawing checked against the hull and structure rules, with the clause it comes from."
        action={<Button variant="solid">Send for sign-off</Button>}
      />
      <CheckSummary complianceCheck={complianceCheck} vessel={vessel} findingCounts={findingCounts} />
      <FindingList findings={visibleFindings} showFailingOnly={showFailingOnly} onToggleFailingOnly={toggleFailingOnly} />
    </div>
  );
};
