import type { StatusBadgeProps } from "../interfaces/statusBadge";
import type { WorkflowRun } from "../types/workflowRun";

export const getRunStatusDisplay = (run: WorkflowRun): StatusBadgeProps => {
  const hasFailedStep = run.steps.some((step) => step.status === "failed");
  if (hasFailedStep) {
    return { label: "Failed", tone: "negative" };
  }
  const waitingApprovalStep = run.steps.find((step) => step.status === "running" && step.needsApproval);
  if (waitingApprovalStep) {
    return { label: "Waiting for approval", tone: "signal" };
  }
  const hasRunningStep = run.steps.some((step) => step.status === "running");
  if (hasRunningStep) {
    return { label: "Running", tone: "warning" };
  }
  return { label: "Done", tone: "positive" };
};
