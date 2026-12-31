import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import type { ApprovalBlockProps } from "../../interfaces/chat";
import { ChatCard } from "../ChatCard/ChatCard";

export const ApprovalBlock = ({ block, decision, onDecide }: ApprovalBlockProps) => {
  const navigate = useNavigate();

  return (
    <ChatCard
      iconName="run"
      title={block.question}
      status={<MetaLine iconName="clock">{block.askedNote}</MetaLine>}
      isWide
      actions={
        decision ? undefined : (
          <>
            <Button variant="solid" onClick={() => onDecide(block.id, "approved")}>
              Approve
            </Button>
            <Button variant="glass" onClick={() => onDecide(block.id, "sent-back")}>
              Send back
            </Button>
            <Button variant="glass" onClick={() => navigate(block.path)}>
              Open draft
            </Button>
          </>
        )
      }
    >
      {decision === "approved" ? <MetaLine iconName="check" tone="positive">You approved it. The workflow carried on.</MetaLine> : null}
      {decision === "sent-back" ? <MetaLine iconName="retry">You sent it back for a new draft.</MetaLine> : null}
      {decision ? null : <MetaLine iconName="info">Also waiting in Runs and approvals</MetaLine>}
    </ChatCard>
  );
};
