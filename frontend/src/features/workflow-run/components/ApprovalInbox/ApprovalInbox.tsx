import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import type { ApprovalInboxProps } from "../../interfaces/workflowRun";
import { ApprovalListItem } from "./ApprovalListItem";
import { ApprovalPreview } from "./ApprovalPreview";
import "../../styles/ApprovalInbox.css";

export const ApprovalInbox = ({ approvals, selectedApprovalId, onSelect, onApprove, onSendBack }: ApprovalInboxProps) => {
  const selectedApproval = approvals.find((approval) => approval.id === selectedApprovalId) ?? approvals[0];

  if (!selectedApproval) {
    return <EmptyState iconName="check" title="Nothing waiting on you" description="New quotes and reports show up here when a workflow reaches an approval step." />;
  }

  return (
    <div className="approval-inbox">
      <ul className="approval-inbox-list" aria-label="Waiting for approval">
        {approvals.map((approval) => (
          <ApprovalListItem key={approval.id} approval={approval} isSelected={approval.id === selectedApproval.id} onSelect={() => onSelect(approval.id)} />
        ))}
      </ul>
      <ApprovalPreview approval={selectedApproval} onApprove={() => onApprove(selectedApproval)} onSendBack={() => onSendBack(selectedApproval)} />
    </div>
  );
};
