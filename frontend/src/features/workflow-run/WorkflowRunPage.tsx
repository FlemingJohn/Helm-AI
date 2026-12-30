import { useState } from "react";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { SegmentedTabs } from "../../shared/components/SegmentedTabs/SegmentedTabs";
import type { FilterChipOption } from "../../shared/interfaces/pageFrame";
import { ApprovalInbox } from "./components/ApprovalInbox/ApprovalInbox";
import { RunDetail } from "./components/RunDetail/RunDetail";
import { RunsTable } from "./components/RunsTable/RunsTable";
import { useApprovalInbox } from "./hooks/useApprovalInbox";
import { useWorkflowRun } from "./hooks/useWorkflowRun";
import type { RunsView } from "./interfaces/workflowRun";
import "./styles/WorkflowRunPage.css";

export const WorkflowRunPage = () => {
  const [runsView, setRunsView] = useState<RunsView>("runs");
  const { runs, selectedRun, selectedRunId, completedStepCount, setSelectedRunId, approveStep } = useWorkflowRun();
  const { openApprovals, decideApproval } = useApprovalInbox();

  const viewOptions: FilterChipOption<RunsView>[] = [
    { value: "runs", label: "Runs", count: runs.length },
    { value: "approvals", label: "Approvals", count: openApprovals.length },
  ];

  return (
    <PageFrame title="Runs and approvals" actions={<SegmentedTabs label="Runs view" options={viewOptions} selectedValue={runsView} onSelect={setRunsView} />}>
      {runsView === "runs" ? (
        <div className="workflow-run-page-columns">
          <RunsTable runs={runs} selectedRunId={selectedRunId} onSelectRun={setSelectedRunId} />
          {selectedRun ? <RunDetail run={selectedRun} completedStepCount={completedStepCount} onApproveStep={approveStep} /> : null}
        </div>
      ) : (
        <ApprovalInbox approvals={openApprovals} onDecide={decideApproval} />
      )}
    </PageFrame>
  );
};
