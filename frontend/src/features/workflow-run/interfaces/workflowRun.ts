import type { ApprovalItem } from "../../../shared/types/approval";
import type { RunStep, WorkflowRun } from "../../../shared/types/workflowRun";

export type RunsView = "runs" | "approvals";

export interface RunsTableProps {
  runs: WorkflowRun[];
  selectedRunId: string;
  onSelectRun: (runId: string) => void;
}

export interface RunsTableRowProps {
  run: WorkflowRun;
  isSelected: boolean;
  onSelect: () => void;
}

export interface RunDetailProps {
  run: WorkflowRun;
  completedStepCount: number;
  onApproveStep: (stepId: string) => void;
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

export interface ApprovalInboxProps {
  approvals: ApprovalItem[];
  onDecide: (approvalId: string) => void;
}

export interface ApprovalInboxRowProps {
  approval: ApprovalItem;
  onDecide: () => void;
}
