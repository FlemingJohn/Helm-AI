import type { RunTimelineProps } from "../../interfaces/workflowRun";
import { RunStepItem } from "./RunStepItem";
import "../../styles/RunTimeline.css";

export const RunTimeline = ({ steps, onApproveStep }: RunTimelineProps) => (
  <ol className="run-timeline">
    {steps.map((step) => (
      <RunStepItem key={step.id} step={step} onApprove={() => onApproveStep(step.id)} />
    ))}
  </ol>
);
