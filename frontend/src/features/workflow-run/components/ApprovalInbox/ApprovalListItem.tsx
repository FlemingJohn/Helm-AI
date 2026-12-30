import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { ApprovalListItemProps } from "../../interfaces/workflowRun";

export const ApprovalListItem = ({ approval, isSelected, onSelect }: ApprovalListItemProps) => {
  const isQuotation = approval.kind === "quotation";

  return (
    <li>
      <button type="button" className={isSelected ? "approval-list-item approval-list-item-selected" : "approval-list-item"} aria-pressed={isSelected} onClick={onSelect}>
        <IconTile iconName={isQuotation ? "quotation" : "hull"} tone="approval" size="small" isTinted />
        <span className="approval-list-item-text">
          <span className="approval-list-item-title">{approval.title}</span>
          <span className="approval-list-item-meta">Asked {formatDate(approval.requestedOn)}</span>
        </span>
      </button>
    </li>
  );
};
