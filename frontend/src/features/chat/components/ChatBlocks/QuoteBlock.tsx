import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { QuoteBlockProps } from "../../interfaces/chat";
import { ChatCard } from "../ChatCard/ChatCard";

export const QuoteBlock = ({ block }: QuoteBlockProps) => {
  const navigate = useNavigate();

  return (
    <ChatCard
      iconName="quotation"
      title={block.title}
      status={<StatusBadge label="Draft" tone="neutral" />}
      actions={
        <>
          <Button variant="solid" onClick={() => navigate("/studio/runs?view=approvals")}>
            Send for approval
          </Button>
          <Button variant="glass" onClick={() => navigate(block.path)}>
            Open in Quotation Copilot
          </Button>
        </>
      }
    >
      <span className="chat-card-figure">{formatRupees(block.totalInRupees)}</span>
      <MetaLine iconName="layers">{block.summary}</MetaLine>
      <ul className="chat-card-rows">
        {block.lines.map((line) => (
          <li key={line.label}>
            <span>{line.label}</span>
            <span>{formatRupees(line.amountInRupees)}</span>
          </li>
        ))}
      </ul>
    </ChatCard>
  );
};
