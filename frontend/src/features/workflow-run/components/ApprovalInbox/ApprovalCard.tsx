import { Button } from "../../../../shared/components/Button/Button";
import { DetailList } from "../../../../shared/components/DetailList/DetailList";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { ApprovalCardProps } from "../../interfaces/workflowRun";

export const ApprovalCard = ({ approval, onApprove, onSendBack }: ApprovalCardProps) => {
  const isQuotation = approval.kind === "quotation";

  return (
    <article className="approval-card">
      <header className="approval-card-header">
        <IconTile iconName={isQuotation ? "quotation" : "hull"} tone="approval" isTinted />
        <div className="approval-card-heading">
          <h2 className="approval-card-title">{approval.title}</h2>
          <p className="approval-card-meta">
            {isQuotation ? "Quote" : "Rule check report"} from {approval.requestedBy} · {approval.workflowName}
          </p>
        </div>
        <StatusBadge label="Waiting" tone="signal" />
      </header>
      <section className="approval-card-preview" aria-label="Draft preview">
        <p className="approval-card-preview-title">
          <StudioIcon name="eye-off" size={12} />
          Draft · {approval.previewTitle}
        </p>
        <DetailList layout="compact" items={approval.previewItems} />
        <p className="approval-card-note">{approval.previewNote}</p>
      </section>
      <footer className="approval-card-footer">
        <span className="approval-card-waiting">
          <StudioIcon name="clock" size={12} />
          Asked {formatDate(approval.requestedOn)} · for {approval.approver}
        </span>
        <div className="approval-card-actions">
          <Button variant="ghost" onClick={onSendBack}>
            Send back
          </Button>
          <Button variant="solid" onClick={onApprove}>
            Approve
          </Button>
        </div>
      </footer>
    </article>
  );
};
