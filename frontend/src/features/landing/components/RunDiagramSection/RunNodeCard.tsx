import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { RunNodeCardProps } from "../../interfaces/runDiagram";

export const RunNodeCard = ({ node, isActive, onFocusNode, onBlurNode }: RunNodeCardProps) => (
  <article
    className={isActive ? "run-node-card run-node-card-active" : "run-node-card"}
    onMouseEnter={() => onFocusNode(node.id)}
    onMouseLeave={onBlurNode}
  >
    {node.hasLeftPort ? <span className="run-node-port run-node-port-left" /> : null}
    {node.hasRightPort ? <span className="run-node-port run-node-port-right" /> : null}
    {node.hasBottomPort ? <span className="run-node-port run-node-port-bottom" /> : null}

    <div className="run-node-topbar">
      <span className="run-node-category">
        <StudioIcon name={node.categoryIconName} size={11} />
        {node.category}
      </span>
      <span className="run-node-dots">···</span>
    </div>

    <div className="run-node-header">
      <span className="run-node-icon">
        <StudioIcon name={node.iconName} size={14} />
      </span>
      <span className="run-node-titles">
        <span className="run-node-title">{node.title}</span>
        <span className="run-node-subtitle">{node.subtitle}</span>
      </span>
    </div>

    <div className="run-node-rows">
      {node.rows.map((row) => (
        <span key={row.label} className="run-node-row">
          <span className="run-node-row-label">{row.label}</span>
          <span className="run-node-row-value">{row.value}</span>
        </span>
      ))}
    </div>
  </article>
);
