import type { RunStep, WorkflowRun } from "../../../shared/types/workflowRun";

export interface RunPickerProps {
  runs: WorkflowRun[];
  selectedRunId: string;
  onSelectRun: (runId: string) => void;
}

export interface RunHeaderProps {
  run: WorkflowRun;
  completedStepCount: number;
}

export interface RunTimelineProps {
  steps: RunStep[];
  onApproveStep: (stepId: string) => void;
}

export interface RunStepItemProps {
  step: RunStep;
  onApprove: () => void;
}
