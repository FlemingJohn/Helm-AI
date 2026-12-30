import type { StatusTone } from "../interfaces/statusBadge";
import type { ApprovalStatus } from "../types/approval";

const approvalStatusLabels: Record<ApprovalStatus, string> = {
  draft: "Draft",
  waiting_for_approval: "Waiting for approval",
  approved: "Approved",
  sent_back: "Sent back",
};

const approvalStatusTones: Record<ApprovalStatus, StatusTone> = {
  draft: "neutral",
  waiting_for_approval: "signal",
  approved: "positive",
  sent_back: "negative",
};

export const getApprovalStatusLabel = (status: ApprovalStatus): string => approvalStatusLabels[status];

export const getApprovalStatusTone = (status: ApprovalStatus): StatusTone => approvalStatusTones[status];
