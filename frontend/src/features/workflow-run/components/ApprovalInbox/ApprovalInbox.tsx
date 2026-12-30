import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import type { ApprovalInboxProps } from "../../interfaces/workflowRun";
import { ApprovalCard } from "./ApprovalCard";
import "../../styles/ApprovalInbox.css";

export const ApprovalInbox = ({ approvals, onApprove, onSendBack }: ApprovalInboxProps) => {
  if (approvals.length === 0) {
    return <EmptyState iconName="check" title="Nothing waiting on you" description="New quotes and reports show up here when a workflow reaches an approval step." />;
  }

  return (
    <CardGrid layout="two-columns">
      {approvals.map((approval) => (
        <ApprovalCard key={approval.id} approval={approval} onApprove={() => onApprove(approval)} onSendBack={() => onSendBack(approval)} />
      ))}
    </CardGrid>
  );
};
