import { Button } from "../../../../shared/components/Button/Button";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { ApprovalInboxRowProps } from "../../interfaces/workflowRun";

export const ApprovalInboxRow = ({ approval, onDecide }: ApprovalInboxRowProps) => {
  const isQuotation = approval.kind === "quotation";

  return (
    <li className="approval-inbox-row">
      <IconTile iconName={isQuotation ? "quotation" : "hull"} />
      <div className="approval-inbox-text">
        <p className="approval-inbox-title">{approval.title}</p>
        <p className="approval-inbox-meta">
          {isQuotation ? "Quote" : "Rule check report"} from {approval.requestedBy} · {formatDate(approval.requestedOn)} · waiting on {approval.approver}
        </p>
      </div>
      <div className="approval-inbox-actions">
        <Button variant="ghost" onClick={onDecide}>
          Send back
        </Button>
        <Button variant="solid" onClick={onDecide}>
          Approve
        </Button>
      </div>
    </li>
  );
};
