import { Button } from "../../shared/components/Button/Button";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { StatusBadge } from "../../shared/components/StatusBadge/StatusBadge";
import { getApprovalStatusLabel, getApprovalStatusTone } from "../../shared/formatters/formatApprovalStatus";
import { CheckSetup } from "./components/CheckSetup/CheckSetup";
import { CheckSummary } from "./components/CheckSummary/CheckSummary";
import { FindingList } from "./components/FindingList/FindingList";
import { useHullRuleCheck } from "./hooks/useHullRuleCheck";
import "./styles/HullRuleCheckPage.css";

export const HullRuleCheckPage = () => {
  const {
    complianceCheck,
    vessel,
    findingCounts,
    visibleFindings,
    findingView,
    setFindingView,
    ruleBooks,
    selectedRuleBookId,
    setSelectedRuleBookId,
  } = useHullRuleCheck("check-1");

  if (!complianceCheck) {
    return null;
  }

  return (
    <PageFrame
      title="Hull Rule Check · Midship section, revision C"
      actions={
        <>
          <StatusBadge label={getApprovalStatusLabel(complianceCheck.status)} tone={getApprovalStatusTone(complianceCheck.status)} />
          <Button variant="glass">Export report</Button>
          <Button variant="solid">Send for sign-off</Button>
        </>
      }
    >
      <div className="hull-rule-check-page-columns">
        <div className="hull-rule-check-page-main">
          <CheckSummary complianceCheck={complianceCheck} vessel={vessel} findingCounts={findingCounts} />
          <FindingList findings={visibleFindings} findingView={findingView} onFindingViewChange={setFindingView} />
        </div>
        <aside>
          <CheckSetup
            complianceCheck={complianceCheck}
            ruleBooks={ruleBooks}
            selectedRuleBookId={selectedRuleBookId}
            onSelectRuleBook={setSelectedRuleBookId}
          />
        </aside>
      </div>
    </PageFrame>
  );
};
