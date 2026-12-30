import type { StatusBadgeProps, StatusTone } from "../interfaces/statusBadge";
import type { RunState, WorkflowRun } from "../types/workflowRun";

export const getRunState = (run: WorkflowRun): RunState => {
  const hasFailedStep = run.steps.some((step) => step.status === "failed");
  if (hasFailedStep) {
    return "failed";
  }
  const isWaitingForApproval = run.steps.some((step) => step.status === "running" && step.needsApproval);
  if (isWaitingForApproval) {
    return "waiting_for_approval";
  }
  const hasRunningStep = run.steps.some((step) => step.status === "running");
  if (hasRunningStep) {
    return "running";
  }
  return "done";
};

const runStateDisplays: Record<RunState, StatusBadgeProps> = {
  failed: { label: "Failed", tone: "negative" },
  waiting_for_approval: { label: "Waiting for approval", tone: "signal" },
  running: { label: "Running", tone: "warning" },
  done: { label: "Done", tone: "positive" },
};

export const getRunStatusDisplay = (run: WorkflowRun): StatusBadgeProps => runStateDisplays[getRunState(run)];

export const getRunTone = (run: WorkflowRun): StatusTone => getRunStatusDisplay(run).tone;
