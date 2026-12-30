import { Card } from "../../../../shared/components/Card/Card";
import { StepTimeline } from "../../../../shared/components/StepTimeline/StepTimeline";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { StepTimelineItem } from "../../../../shared/interfaces/stepTimeline";
import type { ApprovalPanelProps } from "../../interfaces/quotation";

export const ApprovalPanel = ({ approver, senderName, status, totalInRupees }: ApprovalPanelProps) => {
  const isWaiting = status === "waiting_for_approval";
  const items: StepTimelineItem[] = [
    { id: "priced", iconName: "agent", iconTone: "agent", state: "done", title: "Priced by the costing agent", meta: "From the December rate sheet" },
    {
      id: "approve",
      iconName: "shield",
      iconTone: "approval",
      state: isWaiting ? "current" : "upcoming",
      title: `${approver} approves`,
      meta: isWaiting ? `Waiting on ${formatRupees(totalInRupees)}` : "After you send it for approval",
    },
    { id: "send", iconName: "mail", iconTone: "action", state: "upcoming", title: "Quote PDF goes to the client", meta: senderName },
    { id: "version", iconName: "history", state: "upcoming", title: "Every change is kept as a version", meta: "So you can compare drafts later" },
  ];

  return (
    <Card eyebrow="Approval" title="Before it goes out" iconName="shield" iconTone="approval">
      <StepTimeline label="Approval steps" items={items} />
    </Card>
  );
};
