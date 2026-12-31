import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { Skeleton } from "../../../../shared/components/Skeleton/Skeleton";
import type { ApprovalInboxProps } from "../../interfaces/workflowRun";
import { ApprovalPreview } from "./ApprovalPreview";
import { ApprovalTable } from "./ApprovalTable";
import "../../styles/ApprovalInbox.css";

export const ApprovalInbox = ({ approvals, selectedApprovalId, isLoading, onSelect, onApprove, onSendBack }: ApprovalInboxProps) => {
  const selectedApproval = approvals.find((approval) => approval.id === selectedApprovalId) ?? approvals[0];

  if (!isLoading && !selectedApproval) {
    return <EmptyState iconName="check" title="Nothing waiting on you" description="New quotes and reports show up here when a workflow reaches an approval step." />;
  }

  return (
    <div className="approval-inbox">
      <ApprovalTable approvals={approvals} selectedApprovalId={selectedApproval?.id ?? ""} isLoading={isLoading} onSelect={onSelect} />
      {isLoading || !selectedApproval ? (
        <Skeleton shape="card" />
      ) : (
        <ApprovalPreview approval={selectedApproval} onApprove={() => onApprove(selectedApproval)} onSendBack={() => onSendBack(selectedApproval)} />
      )}
    </div>
  );
};
