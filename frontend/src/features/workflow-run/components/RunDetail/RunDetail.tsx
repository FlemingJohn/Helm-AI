import { SidePanel } from "../../../../shared/components/SidePanel/SidePanel";
import type { RunDetailProps } from "../../interfaces/workflowRun";
import { RunHeader } from "../RunHeader/RunHeader";
import { RunTimeline } from "../RunTimeline/RunTimeline";

export const RunDetail = ({ run, completedStepCount, onApproveStep }: RunDetailProps) => (
  <SidePanel label="Run details">
    <RunHeader run={run} completedStepCount={completedStepCount} />
    <RunTimeline steps={run.steps} onApproveStep={onApproveStep} />
  </SidePanel>
);
