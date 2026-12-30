export type RunStepStatus = "waiting" | "running" | "done" | "failed";

export interface RunStep {
  id: string;
  label: string;
  detail: string;
  agentName: string;
  status: RunStepStatus;
  needsApproval: boolean;
}

export interface WorkflowRun {
  id: string;
  workflowName: string;
  startedOn: string;
  elapsedSeconds: number;
  costInRupees: number;
  steps: RunStep[];
}
