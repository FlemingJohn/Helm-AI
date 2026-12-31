import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { StatRing } from "../../../../shared/components/StatChart/StatRing";
import { useToast } from "../../../../shared/hooks/useToast";
import type { TenderBlockProps } from "../../interfaces/chat";
import { ChatCard } from "../ChatCard/ChatCard";

export const TenderBlock = ({ block }: TenderBlockProps) => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const shortlist = () => {
    showToast({ tone: "success", title: "Shortlisted", description: `${block.title} is on your Tender Scout shortlist.` });
  };

  return (
    <ChatCard
      iconName="tender"
      title={block.title}
      status={
        <span className="chat-card-fit">
          <StatRing percent={block.fitScore} label={`Fit ${block.fitScore}`} />
          {`Fit ${block.fitScore}`}
        </span>
      }
      actions={
        <>
          <Button variant="glass" onClick={() => navigate(block.path)}>
            Open in Tender Scout
          </Button>
          <Button variant="glass" onClick={shortlist}>
            Shortlist
          </Button>
        </>
      }
    >
      <MetaLine iconName="clock">{block.closingNote}</MetaLine>
      <ul className="chat-card-rows">
        <li>
          <span>Estimated value</span>
          <span>{block.valueLabel}</span>
        </li>
        <li>
          <span>Similar past jobs</span>
          <span>{block.similarJobCount}</span>
        </li>
      </ul>
    </ChatCard>
  );
};
