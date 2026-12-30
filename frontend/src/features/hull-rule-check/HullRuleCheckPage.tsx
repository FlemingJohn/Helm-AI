import { useCallback, useState } from "react";
import { Button } from "../../shared/components/Button/Button";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { getApprovalStatusLabel } from "../../shared/formatters/formatApprovalStatus";
import { formatDate } from "../../shared/formatters/formatDate";
import { useToast } from "../../shared/hooks/useToast";
import { CheckSetup } from "./components/CheckSetup/CheckSetup";
import { CheckSummary } from "./components/CheckSummary/CheckSummary";
import { FindingDetail } from "./components/FindingDetail/FindingDetail";
import { FindingList } from "./components/FindingList/FindingList";
import { SignOffDialog } from "./components/SignOffDialog/SignOffDialog";
import { useCheckAgain } from "./hooks/useCheckAgain";
import { useHullRuleCheck } from "./hooks/useHullRuleCheck";
import "./styles/HullRuleCheckPage.css";

export const HullRuleCheckPage = () => {
  const ruleCheck = useHullRuleCheck("check-1");
  const [isConfirmingSignOff, setIsConfirmingSignOff] = useState(false);
  const { showToast } = useToast();
  const { complianceCheck, status, findingCounts } = ruleCheck;

  const finishCheck = useCallback(() => {
    showToast({ tone: "success", title: "Check finished", description: "Same results as before. Update the drawing to clear the failing findings." });
  }, [showToast]);
  const { isChecking, startCheck } = useCheckAgain(finishCheck);

  if (!complianceCheck) {
    return null;
  }

  const confirmSignOff = () => {
    ruleCheck.sendForSignOff();
    setIsConfirmingSignOff(false);
    showToast({ tone: "success", title: "Report sent for sign-off", description: `${complianceCheck.signOffBy} has it in their approvals.` });
  };

  return (
    <PageFrame
      title="Hull Rule Check"
      iconName="hull"
      description="Checks each drawing against the class rule book and shows what fails and how to fix it."
      metaItems={[
        { iconName: "anchor", label: ruleCheck.vessel ? ruleCheck.vessel.name : "No vessel" },
        { iconName: "drawing", label: complianceCheck.documentName },
        { iconName: "layers", label: "Midship section" },
        { iconName: "history", label: "Revision C" },
        { iconName: "clock", label: `Checked ${formatDate(complianceCheck.checkedOn)}` },
        { iconName: status === "draft" ? "pencil" : "shield", label: getApprovalStatusLabel(status) },
      ]}
      actions={
        <>
          <Button variant="glass">
            <StudioIcon name="download" />
            Export report
          </Button>
          {status === "draft" ? (
            <Button variant="solid" onClick={() => setIsConfirmingSignOff(true)}>
              Send for sign-off
            </Button>
          ) : null}
        </>
      }
    >
      <div className="hull-rule-check-page">
        <CheckSummary complianceCheck={complianceCheck} findingCounts={findingCounts} />
        <div className="hull-rule-check-page-columns">
          <FindingList
            failingFindings={ruleCheck.failingFindings}
            passingFindings={ruleCheck.passingFindings}
            filterOptions={ruleCheck.filterOptions}
            selectedFilter={ruleCheck.selectedFilter}
            selectedFindingId={ruleCheck.selectedFindingId}
            onFilterChange={ruleCheck.setSelectedFilter}
            onSelectFinding={ruleCheck.setSelectedFindingId}
          />
          <aside className="hull-rule-check-page-side">
            {ruleCheck.selectedFinding ? <FindingDetail finding={ruleCheck.selectedFinding} /> : null}
            <CheckSetup
              complianceCheck={complianceCheck}
              ruleBooks={ruleCheck.ruleBooks}
              selectedRuleBookId={ruleCheck.selectedRuleBookId}
              isChecking={isChecking}
              onSelectRuleBook={ruleCheck.setSelectedRuleBookId}
              onCheckAgain={startCheck}
            />
          </aside>
        </div>
      </div>
      {isConfirmingSignOff ? (
        <SignOffDialog failingCount={findingCounts.failing} signOffBy={complianceCheck.signOffBy} onConfirm={confirmSignOff} onCancel={() => setIsConfirmingSignOff(false)} />
      ) : null}
    </PageFrame>
  );
};
