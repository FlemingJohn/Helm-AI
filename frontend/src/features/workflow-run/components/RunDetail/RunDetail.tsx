import type { RunDetailProps } from "../../interfaces/workflowRun";
import { RunHeader } from "../RunHeader/RunHeader";
import { RunTimeline } from "../RunTimeline/RunTimeline";
import "../../styles/RunDetail.css";

export const RunDetail = ({ run, completedStepCount, onApproveStep }: RunDetailProps) => (
  <aside className="run-detail" aria-label="Run details">
    <RunHeader run={run} completedStepCount={completedStepCount} />
    <RunTimeline steps={run.steps} onApproveStep={onApproveStep} />
  </aside>
);
