import { Button } from "../../../../shared/components/Button/Button";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { getApprovalStatusLabel, getApprovalStatusTone } from "../../../../shared/formatters/formatApprovalStatus";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { ApprovalRowProps } from "../../interfaces/dashboard";

export const ApprovalRow = ({ approvalItem }: ApprovalRowProps) => (
  <li className="approval-row">
    <div className="approval-row-text">
      <p className="approval-row-title">{approvalItem.title}</p>
      <p className="approval-row-meta">
        For {approvalItem.approver} · {formatDate(approvalItem.requestedOn)}
      </p>
    </div>
    <StatusBadge label={getApprovalStatusLabel(approvalItem.status)} tone={getApprovalStatusTone(approvalItem.status)} />
    <Button variant="glass">Review</Button>
  </li>
);
