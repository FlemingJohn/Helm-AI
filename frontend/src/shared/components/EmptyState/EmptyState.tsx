import type { EmptyStateProps } from "../../interfaces/pageFrame";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/EmptyState.css";

export const EmptyState = ({ iconName, title, description, action }: EmptyStateProps) => (
  <div className="empty-state">
    <span className="empty-state-icon">
      <StudioIcon name={iconName} size={20} />
    </span>
    <h2 className="empty-state-title">{title}</h2>
    <p className="empty-state-description">{description}</p>
    {action ? <div className="empty-state-action">{action}</div> : null}
  </div>
);
