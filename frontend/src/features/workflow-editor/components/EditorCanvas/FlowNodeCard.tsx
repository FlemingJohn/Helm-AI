import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { FlowNodeCardProps } from "../../interfaces/workflowEditor";
import { flowNodeKindStyles } from "../../content/flowNodeKindStyles";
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
          <span className="flow-node-card-icon">
            <StudioIcon name={node.iconName} />
          </span>
          <span className="flow-node-card-titles">
            <span className="flow-node-card-title">{node.title}</span>
            <span className="flow-node-card-subtitle">{node.subtitle}</span>
          </span>
        </span>
        <span className="flow-node-card-details">
          {node.details.map((detail) => (
            <span key={detail.term} className="flow-node-card-detail">
              <span className="flow-node-card-term">{detail.term}</span>
              <span className="flow-node-card-value">{detail.value}</span>
            </span>
          ))}
        </span>
      </span>
    </button>
  );
};
