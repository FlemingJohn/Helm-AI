import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FilterChips } from "../../shared/components/FilterChips/FilterChips";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { SegmentedTabs } from "../../shared/components/SegmentedTabs/SegmentedTabs";
import { useSimulatedLoading } from "../../shared/hooks/useSimulatedLoading";
import { useToast } from "../../shared/hooks/useToast";
import type { FilterChipOption } from "../../shared/interfaces/pageFrame";
import type { ApprovalItem } from "../../shared/types/approval";
import { ApprovalInbox } from "./components/ApprovalInbox/ApprovalInbox";
import { DecisionDialog } from "./components/DecisionDialog/DecisionDialog";
import { RunDetail } from "./components/RunDetail/RunDetail";
import { RunStats } from "./components/RunStats/RunStats";
import { RunsTable } from "./components/RunsTable/RunsTable";
import { useApprovalInbox } from "./hooks/useApprovalInbox";
import { usePendingDecision } from "./hooks/usePendingDecision";
import { useRunStats } from "./hooks/useRunStats";
import { useWorkflowRun } from "./hooks/useWorkflowRun";
import type { DecisionKind, RunsView } from "./interfaces/workflowRun";
import "./styles/WorkflowRunPage.css";

export const WorkflowRunPage = () => {
  const [searchParams] = useSearchParams();
  const [runsView, setRunsView] = useState<RunsView>(searchParams.get("view") === "approvals" ? "approvals" : "runs");
  const workflowRun = useWorkflowRun();
  const { openApprovals, selectedApprovalId, setSelectedApprovalId, decideApproval } = useApprovalInbox();
  const runStats = useRunStats(workflowRun.runs);
  const { pendingDecision, askForDecision, confirmDecision, cancelDecision } = usePendingDecision();
  const { showToast } = useToast();
  const isLoading = useSimulatedLoading();
  const selectedRun = workflowRun.selectedRun;

  const viewOptions: FilterChipOption<RunsView>[] = [
    { value: "runs", label: "Runs", count: workflowRun.runs.length },
    { value: "approvals", label: "Approvals", count: openApprovals.length },
  ];

  const showDecisionToast = (kind: DecisionKind, title: string, requestedBy: string) => {
    if (kind === "approve") {
      showToast({ tone: "success", title: `${title} approved`, description: "The workflow carried on to its next step." });
      return;
    }
    showToast({ tone: "info", title: `${title} sent back`, description: `${requestedBy} is making a new draft.` });
  };

  const askAboutStep = (kind: DecisionKind, stepId: string) => {
    if (!selectedRun) {
      return;
    }
    const step = selectedRun.steps.find((candidate) => candidate.id === stepId);
    const previousStep = selectedRun.steps.find((_, index) => selectedRun.steps[index + 1]?.id === stepId);
    const requestedBy = previousStep?.agentName ?? selectedRun.workflowName;
    askForDecision({
      kind,
      title: selectedRun.workflowName,
      approver: step?.label ?? "the approver",
      requestedBy,
      onDecided: () => {
        if (kind === "approve") {
          workflowRun.approveStep(stepId);
        } else {
          workflowRun.sendBackStep(stepId);
        }
        showDecisionToast(kind, selectedRun.workflowName, requestedBy);
      },
    });
  };

  const askAboutApproval = (kind: DecisionKind, approval: ApprovalItem) => {
    askForDecision({
      kind,
      title: approval.title,
      approver: approval.approver,
      requestedBy: approval.requestedBy,
      onDecided: () => {
        decideApproval(approval.id);
        showDecisionToast(kind, approval.title, approval.requestedBy);
      },
    });
  };

  const retrySelectedRun = () => {
    workflowRun.retryRun();
    showToast({ tone: "info", title: "Trying the failed step again", description: "Helm will tell you here if it fails again." });
  };

  return (
    <PageFrame
      title="Runs and approvals"
      iconName="run"
      description="Follow each workflow run step by step and approve drafts before anything goes out."
      actions={<SegmentedTabs label="Runs view" options={viewOptions} selectedValue={runsView} onSelect={setRunsView} />}
    >
      <div className="workflow-run-page">
        <RunStats summary={runStats} />
        {runsView === "runs" ? (
          <>
            <PageToolbar>
              <SearchField label="Search runs" value={workflowRun.searchText} onChange={workflowRun.setSearchText} />
              <FilterChips label="Filter runs by state" options={workflowRun.stateOptions} selectedValue={workflowRun.selectedState} onSelect={workflowRun.setSelectedState} />
            </PageToolbar>
            <div className={selectedRun ? "workflow-run-page-columns workflow-run-page-columns-open" : "workflow-run-page-columns"}>
              <RunsTable runs={workflowRun.visibleRuns} selectedRunId={workflowRun.selectedRunId} isLoading={isLoading} isCompact={selectedRun !== undefined} onSelectRun={workflowRun.setSelectedRunId} />
              {selectedRun ? (
                <RunDetail
                  run={selectedRun}
                  onApproveStep={(stepId) => askAboutStep("approve", stepId)}
                  onSendBackStep={(stepId) => askAboutStep("send_back", stepId)}
                  onRetry={retrySelectedRun}
                  onClose={workflowRun.closeRun}
                />
              ) : null}
            </div>
          </>
        ) : (
          <ApprovalInbox
            approvals={openApprovals}
            selectedApprovalId={selectedApprovalId}
            onSelect={setSelectedApprovalId}
            onApprove={(approval) => askAboutApproval("approve", approval)}
            onSendBack={(approval) => askAboutApproval("send_back", approval)}
            isLoading={isLoading}
          />
        )}
      </div>
      {pendingDecision ? <DecisionDialog decision={pendingDecision} onConfirm={confirmDecision} onCancel={cancelDecision} /> : null}
    </PageFrame>
  );
};
