import { Card } from "../../../../shared/components/Card/Card";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { ApprovalPanelProps } from "../../interfaces/quotation";
import "../../styles/ApprovalPanel.css";

export const ApprovalPanel = ({ approver, totalInRupees }: ApprovalPanelProps) => (
  <Card eyebrow="Approval" title="Before it goes out">
    <ol className="approval-panel-steps">
      <li className="approval-panel-step">
        <StudioIcon name="shield" size={14} />
        <span>
          {approver} approves {formatRupees(totalInRupees)}
        </span>
      </li>
      <li className="approval-panel-step">
        <StudioIcon name="mail" size={14} />
        <span>Quote PDF goes to the sender of the enquiry</span>
      </li>
      <li className="approval-panel-step">
        <StudioIcon name="history" size={14} />
        <span>Every change is kept as a new version</span>
      </li>
    </ol>
  </Card>
);
