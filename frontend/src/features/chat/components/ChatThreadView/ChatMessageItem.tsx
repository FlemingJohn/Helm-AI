import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import type { ChatMessageItemProps } from "../../interfaces/chat";
import { ChatBlockView } from "../ChatBlocks/ChatBlockView";

export const ChatMessageItem = ({ message, decisions, onDecide, onSaveWorkflow }: ChatMessageItemProps) => {
  if (message.author === "user") {
    return <p className="chat-message-user">{message.text}</p>;
  }

  return (
    <div className="chat-message-agent">
      <div className="chat-message-sender">
        <IconTile iconName={message.iconName} tone="agent" size="small" isTinted />
        <span>{message.senderName}</span>
        {message.metaIconName && message.metaLabel ? <MetaLine iconName={message.metaIconName}>{message.metaLabel}</MetaLine> : null}
      </div>
      <p className="chat-message-text">{message.text}</p>
      {message.blocks.length > 0 ? (
        <div className="chat-message-blocks">
          {message.blocks.map((block) => (
            <ChatBlockView key={`${message.id}-${block.kind}`} block={block} decisions={decisions} onDecide={onDecide} onSaveWorkflow={onSaveWorkflow} />
          ))}
        </div>
      ) : null}
    </div>
  );
};
