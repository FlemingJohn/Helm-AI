import type { StudioIconName } from "../interfaces/icon";

export type RunStepStatus = "waiting" | "running" | "done" | "failed";

export type RunStepKind = "trigger" | "agent" | "action" | "approval";

export type RunState = "running" | "waiting_for_approval" | "done" | "failed";

export interface RunStep {
  id: string;
  label: string;
  detail: string;
  agentName: string;
  kind: RunStepKind;
  status: RunStepStatus;
  needsApproval: boolean;
  durationSeconds: number;
  outputPreview?: string;
}

export interface WorkflowRun {
  id: string;
  workflowName: string;
  iconName: StudioIconName;
  triggerLabel: string;
  projectName: string;
  startedOn: string;
  elapsedSeconds: number;
  costInRupees: number;
  steps: RunStep[];
}
