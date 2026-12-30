import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import type { ApprovalInboxProps } from "../../interfaces/workflowRun";
import { ApprovalInboxRow } from "./ApprovalInboxRow";
import "../../styles/ApprovalInbox.css";

export const ApprovalInbox = ({ approvals, onDecide }: ApprovalInboxProps) => {
  if (approvals.length === 0) {
    return <EmptyState iconName="check" title="Nothing waiting on you" description="New quotes and reports show up here when a workflow reaches an approval step." />;
  }

  return (
    <ul className="approval-inbox">
      {approvals.map((approval) => (
        <ApprovalInboxRow key={approval.id} approval={approval} onDecide={() => onDecide(approval.id)} />
      ))}
    </ul>
  );
};
