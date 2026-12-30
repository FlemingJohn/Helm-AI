import { Button } from "../../../../shared/components/Button/Button";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { MetaChipRow } from "../../../../shared/components/MetaChip/MetaChipRow";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { ApprovalPreviewProps } from "../../interfaces/workflowRun";

export const ApprovalPreview = ({ approval, onApprove, onSendBack }: ApprovalPreviewProps) => {
  const isQuotation = approval.kind === "quotation";
  const nextStepText = isQuotation
    ? "Approving sends the quote PDF to the client. Sending it back returns it to the costing agent with your note."
    : "Approving signs off the report and files it with the project. Sending it back asks for a new drawing check.";

  return (
    <article className="approval-preview" aria-label={`Draft of ${approval.title}`}>
      <header className="approval-preview-header">
        <IconTile iconName={isQuotation ? "quotation" : "hull"} tone="approval" size="large" isTinted />
        <div className="approval-preview-heading">
          <p className="text-eyebrow approval-preview-eyebrow">{isQuotation ? "Quote" : "Rule check report"}</p>
          <h2 className="approval-preview-title">{approval.title}</h2>
          <MetaChipRow
            label="Approval details"
            items={[
              { iconName: "agent", label: approval.requestedBy },
              { iconName: "layers", label: approval.workflowName },
              { iconName: "clock", label: `Asked ${formatDate(approval.requestedOn)}` },
              { iconName: "user", label: approval.approver },
            ]}
          />
        </div>
        <StatusBadge label="Waiting on you" tone="signal" />
      </header>
      <dl className="approval-preview-figures">
        {approval.previewItems.map((item) => (
          <div key={item.term} className="approval-preview-figure">
            <dt>{item.term}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      <section className="approval-preview-section">
        <SectionHeading title={approval.previewTitle} iconName="eye-off" size="small" />
        <p className="approval-preview-text">{approval.previewNote}</p>
      </section>
      <section className="approval-preview-section">
        <SectionHeading title="What happens next" iconName="arrow-right" size="small" />
        <p className="approval-preview-text">{nextStepText}</p>
      </section>
      <footer className="approval-preview-actions">
        <Button variant="ghost" onClick={onSendBack}>
          Send back
        </Button>
        <Button variant="solid" onClick={onApprove}>
          Approve
        </Button>
      </footer>
    </article>
  );
};
