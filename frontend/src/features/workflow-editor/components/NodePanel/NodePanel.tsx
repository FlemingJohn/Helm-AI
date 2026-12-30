import { Button } from "../../../../shared/components/Button/Button";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { NodePanelProps } from "../../interfaces/workflowEditor";
import { flowNodeKindStyles } from "../../content/flowNodeKindStyles";
import "../../styles/NodePanel.css";

export const NodePanel = ({ node, onClose }: NodePanelProps) => {
  const kindStyle = flowNodeKindStyles[node.kind];

  return (
    <aside className="node-panel" aria-label={`${kindStyle.label} settings`}>
      <header className="node-panel-header">
        <span className="node-panel-kind">
          <StudioIcon name={kindStyle.iconName} size={14} />
          {kindStyle.label}
        </span>
        <button type="button" className="node-panel-close" aria-label="Close" onClick={onClose}>
          <StudioIcon name="close" />
        </button>
      </header>
      <div className="node-panel-identity">
        <span className="node-panel-icon">
          <StudioIcon name={node.iconName} />
        </span>
        <span>
          <span className="node-panel-title">{node.title}</span>
          <span className="node-panel-subtitle">{node.subtitle}</span>
        </span>
        <button type="button" className="node-panel-change">
          Change
        </button>
      </div>
      <label className="node-panel-field">
        <span className="node-panel-label">Instructions</span>
        <textarea className="node-panel-textarea" defaultValue={node.instructions} />
      </label>
      <div className="node-panel-field">
        <span className="node-panel-label">Settings</span>
        <dl className="node-panel-details">
          {node.details.map((detail) => (
            <div key={detail.term} className="node-panel-detail">
              <dt>{detail.term}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <footer className="node-panel-footer">
        <Button variant="ghost">Delete step</Button>
        <Button variant="glass">Done</Button>
      </footer>
    </aside>
  );
};
