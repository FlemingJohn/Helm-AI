import { Card } from "../../../../shared/components/Card/Card";
import type { ApprovalQueueSectionProps } from "../../interfaces/dashboard";
import { ApprovalRow } from "./ApprovalRow";
import "../../styles/ApprovalQueueSection.css";

export const ApprovalQueueSection = ({ approvalItems }: ApprovalQueueSectionProps) => (
  <Card eyebrow="Approval gate" title="Waiting for a person">
    <ul className="approval-queue">
      {approvalItems.map((approvalItem) => (
        <ApprovalRow key={approvalItem.id} approvalItem={approvalItem} />
      ))}
    </ul>
  </Card>
);
