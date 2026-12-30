import type { StatusBadgeProps } from "../../interfaces/statusBadge";
import "../../styles/StatusBadge.css";

export const StatusBadge = ({ label, tone }: StatusBadgeProps) => (
  <span className={`status-badge status-badge-${tone}`}>
    <span className="status-badge-dot" />
    {label}
  </span>
);
