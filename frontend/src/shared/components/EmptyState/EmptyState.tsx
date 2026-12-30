import type { EmptyStateProps } from "../../interfaces/pageFrame";
import { IconTile } from "../IconTile/IconTile";
import "../../styles/EmptyState.css";

export const EmptyState = ({ iconName, title, description, action }: EmptyStateProps) => (
  <div className="empty-state">
    <IconTile iconName={iconName} size="large" />
    <h2 className="empty-state-title">{title}</h2>
    <p className="empty-state-description">{description}</p>
    {action ? <div className="empty-state-action">{action}</div> : null}
  </div>
);
