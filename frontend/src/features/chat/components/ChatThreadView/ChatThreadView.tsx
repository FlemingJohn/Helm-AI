import type { ChatThreadViewProps } from "../../interfaces/chat";
import { ChatMessageItem } from "./ChatMessageItem";

export const ChatThreadView = ({ messages, decisions, onDecide, onSaveWorkflow }: ChatThreadViewProps) => (
  <div className="chat-thread">
    {messages.map((message) => (
      <ChatMessageItem key={message.id} message={message} decisions={decisions} onDecide={onDecide} onSaveWorkflow={onSaveWorkflow} />
    ))}
  </div>
);
