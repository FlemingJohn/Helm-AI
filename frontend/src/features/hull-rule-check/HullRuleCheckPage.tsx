import { useCallback, useState } from "react";
import { Button } from "../../shared/components/Button/Button";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { StatusBadge } from "../../shared/components/StatusBadge/StatusBadge";
import { getApprovalStatusLabel, getApprovalStatusTone } from "../../shared/formatters/formatApprovalStatus";
import { useSimulatedLoading } from "../../shared/hooks/useSimulatedLoading";
import { useToast } from "../../shared/hooks/useToast";
import { CheckSetup } from "./components/CheckSetup/CheckSetup";
import { FindingDetail } from "./components/FindingDetail/FindingDetail";
import { FindingList } from "./components/FindingList/FindingList";
import { SignOffDialog } from "./components/SignOffDialog/SignOffDialog";
import { useCheckAgain } from "./hooks/useCheckAgain";
import { useExportReport } from "./hooks/useExportReport";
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
  const exportReport = useExportReport(complianceCheck);
  const isLoading = useSimulatedLoading();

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
      actions={
        <>
          <StatusBadge label={getApprovalStatusLabel(status)} tone={getApprovalStatusTone(status)} />
          <Button variant="glass" onClick={exportReport}>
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
        <FindingList
          failingFindings={ruleCheck.failingFindings}
          passingFindings={ruleCheck.passingFindings}
          filterOptions={ruleCheck.filterOptions}
          selectedFilter={ruleCheck.selectedFilter}
          selectedFindingId={ruleCheck.selectedFindingId}
          onFilterChange={ruleCheck.setSelectedFilter}
          onSelectFinding={ruleCheck.setSelectedFindingId}
          isLoading={isLoading}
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
      {isConfirmingSignOff ? (
        <SignOffDialog failingCount={findingCounts.failing} signOffBy={complianceCheck.signOffBy} onConfirm={confirmSignOff} onCancel={() => setIsConfirmingSignOff(false)} />
      ) : null}
    </PageFrame>
  );
};
