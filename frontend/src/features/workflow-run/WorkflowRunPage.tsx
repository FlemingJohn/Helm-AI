import { PageHeading } from "../../shared/components/PageHeading/PageHeading";
import { RunHeader } from "./components/RunHeader/RunHeader";
import { RunPicker } from "./components/RunPicker/RunPicker";
import { RunTimeline } from "./components/RunTimeline/RunTimeline";
import { useWorkflowRun } from "./hooks/useWorkflowRun";
import "./styles/WorkflowRunPage.css";

export const WorkflowRunPage = () => {
  const { runs, selectedRun, selectedRunId, completedStepCount, setSelectedRunId, approveStep } = useWorkflowRun();

  return (
    <div className="workflow-run-page">
      <PageHeading
        eyebrow="Workflow runs"
        title="Every step, on record"
        description="Follow each run from the first input to the approved output, including who approved it and what it cost."
      />
      <div className="workflow-run-page-columns">
        <RunPicker runs={runs} selectedRunId={selectedRunId} onSelectRun={setSelectedRunId} />
        {selectedRun ? (
          <div className="workflow-run-page-detail">
            <RunHeader run={selectedRun} completedStepCount={completedStepCount} />
            <RunTimeline steps={selectedRun.steps} onApproveStep={approveStep} />
          </div>
        ) : null}
      </div>
    </div>
  );
};
