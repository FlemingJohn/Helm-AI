import { DetailList } from "../../../../shared/components/DetailList/DetailList";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { flowNodeKindStyles } from "../../content/flowNodeKindStyles";
import type { FlowNodeCardProps } from "../../interfaces/workflowEditor";
import "../../styles/FlowNodeCard.css";

export const FlowNodeCard = ({ node, isSelected, onSelect }: FlowNodeCardProps) => {
  const kindStyle = flowNodeKindStyles[node.kind];
  const classNames = ["flow-node-card", `flow-node-card-${node.kind}`, isSelected ? "flow-node-card-selected" : ""].filter(Boolean).join(" ");

  return (
    <button type="button" className={classNames} aria-pressed={isSelected} onClick={onSelect}>
      <span className="flow-node-card-kind">
        <StudioIcon name={kindStyle.iconName} size={14} />
        {kindStyle.label}
      </span>
      <span className="flow-node-card-body">
        <span className="flow-node-card-heading">
          <IconTile iconName={node.iconName} size="small" />
          <span className="flow-node-card-titles">
            <span className="flow-node-card-title">{node.title}</span>
            <span className="flow-node-card-subtitle">{node.subtitle}</span>
          </span>
        </span>
        <DetailList layout="compact" items={node.details} />
      </span>
    </button>
  );
};
