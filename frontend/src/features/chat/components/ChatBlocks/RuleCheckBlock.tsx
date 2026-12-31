import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import type { RuleCheckBlockProps } from "../../interfaces/chat";
import { ChatCard } from "../ChatCard/ChatCard";

export const RuleCheckBlock = ({ block }: RuleCheckBlockProps) => {
  const navigate = useNavigate();
  const isChecked = block.rows.length > 0;
  const hasFailures = block.failingCount > 0;

  return (
    <ChatCard
      iconName="hull"
      title={block.title}
      status={isChecked ? <StatusBadge label={`${block.failingCount} failing`} tone={hasFailures ? "negative" : "positive"} /> : <StatusBadge label="Not checked" tone="warning" />}
      actions={
        <>
          <Button variant={isChecked ? "glass" : "solid"} onClick={() => navigate(block.path)}>
            {isChecked ? "Open in Hull Rule Check" : "Check this revision"}
          </Button>
          {isChecked ? <Button variant="glass" onClick={() => navigate(block.path)}>Check again</Button> : null}
        </>
      }
    >
      {isChecked ? <span className={hasFailures ? "chat-card-figure chat-card-figure-negative" : "chat-card-figure"}>{`${block.failingCount} of ${block.totalCount}`}</span> : null}
      <MetaLine iconName="alert">{block.summary}</MetaLine>
      {isChecked ? (
        <ul className="chat-card-rows">
          {block.rows.map((row) => (
            <li key={row.label} className={row.isPassing ? "chat-card-row-pass" : "chat-card-row-fail"}>
              <span className="chat-card-row-label">
                <StudioIcon name={row.isPassing ? "check" : "close"} size={12} />
                {row.label}
              </span>
              <span>{row.value}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </ChatCard>
  );
};
