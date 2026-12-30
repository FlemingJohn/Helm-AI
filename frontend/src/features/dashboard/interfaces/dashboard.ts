import type { ApprovalItem } from "../../../shared/types/approval";
import type { WorkflowRun } from "../../../shared/types/workflowRun";

export interface SummaryStat {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface StatTileProps {
  stat: SummaryStat;
}

export interface SummarySectionProps {
  stats: SummaryStat[];
}

export interface ApprovalRowProps {
  approvalItem: ApprovalItem;
}

export interface RunRowProps {
  run: WorkflowRun;
}

export interface ApprovalQueueSectionProps {
  approvalItems: ApprovalItem[];
}

export interface RecentRunsSectionProps {
  runs: WorkflowRun[];
}
