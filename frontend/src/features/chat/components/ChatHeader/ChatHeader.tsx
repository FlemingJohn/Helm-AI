import { Tag } from "../../../../shared/components/Tag/Tag";
import type { ChatHeaderProps } from "../../interfaces/chat";

export const ChatHeader = ({ thread }: ChatHeaderProps) => (
  <header className="chat-header">
    <h1 className="chat-header-title">{thread.title}</h1>
    <span className="chat-header-context">
      <Tag label={thread.agentName} iconName={thread.agentIconName} />
      {thread.projectName === "None" ? null : <Tag label={thread.projectName} iconName="anchor" />}
    </span>
  </header>
);
