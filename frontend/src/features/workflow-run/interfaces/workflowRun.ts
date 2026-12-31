import type { FilterChipOption } from "../../../shared/interfaces/pageFrame";
import type { ApprovalItem } from "../../../shared/types/approval";
import type { RunState, WorkflowRun } from "../../../shared/types/workflowRun";

export type RunsView = "runs" | "approvals";

export type RunStateFilter = RunState | "all";

export type RunStateOption = FilterChipOption<RunStateFilter>;

export type DecisionKind = "approve" | "send_back";

export interface PendingDecision {
  kind: DecisionKind;
  title: string;
  approver: string;
  requestedBy: string;
  onDecided: () => void;
}

export interface RunStatsSummary {
  runningCount: number;
  waitingCount: number;
  doneTodayCount: number;
  failedCount: number;
  spentTodayInRupees: number;
  oldestWaitingName: string;
  failedRunName: string;
}

export interface RunStatsProps {
  summary: RunStatsSummary;
}

export interface RunsTableProps {
  runs: WorkflowRun[];
  selectedRunId: string;
  isLoading: boolean;
  isCompact: boolean;
  onSelectRun: (runId: string) => void;
}

export interface RunDetailProps {
  run: WorkflowRun;
  onApproveStep: (stepId: string) => void;
  onSendBackStep: (stepId: string) => void;
  onRetry: () => void;
  onClose: () => void;
}

export interface RunHeaderProps {
  run: WorkflowRun;
}

export interface RunTimelineProps {
  run: WorkflowRun;
  onApproveStep: (stepId: string) => void;
  onSendBackStep: (stepId: string) => void;
}

export interface ApprovalInboxProps {
  approvals: ApprovalItem[];
  selectedApprovalId: string;
  onSelect: (approvalId: string) => void;
  onApprove: (approval: ApprovalItem) => void;
  onSendBack: (approval: ApprovalItem) => void;
  isLoading: boolean;
}

export interface ApprovalTableProps {
  approvals: ApprovalItem[];
  selectedApprovalId: string;
  isLoading: boolean;
  onSelect: (approvalId: string) => void;
}

export interface ApprovalPreviewProps {
  approval: ApprovalItem;
  onApprove: () => void;
  onSendBack: () => void;
}

export interface DecisionDialogProps {
  decision: PendingDecision;
  onConfirm: () => void;
  onCancel: () => void;
}
