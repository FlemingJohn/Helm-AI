import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { ChatCardProps } from "../../interfaces/chat";

export const ChatCard = ({ iconName, title, status, children, actions, isWide = false }: ChatCardProps) => (
  <article className={isWide ? "chat-card chat-card-wide" : "chat-card"}>
    <header className="chat-card-header">
      <span className="chat-card-title">
        <StudioIcon name={iconName} size={16} />
        {title}
      </span>
      {status}
    </header>
    {children}
    {actions ? <div className="chat-card-actions">{actions}</div> : null}
  </article>
);
