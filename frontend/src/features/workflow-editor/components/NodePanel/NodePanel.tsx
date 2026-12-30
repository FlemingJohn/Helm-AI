import { Button } from "../../../../shared/components/Button/Button";
import { DetailList } from "../../../../shared/components/DetailList/DetailList";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { SidePanel } from "../../../../shared/components/SidePanel/SidePanel";
import { flowNodeKindStyles } from "../../content/flowNodeKindStyles";
import type { NodePanelProps } from "../../interfaces/workflowEditor";
import "../../styles/NodePanel.css";

export const NodePanel = ({ node, onClose }: NodePanelProps) => {
  const kindStyle = flowNodeKindStyles[node.kind];

  return (
    <SidePanel label={`${kindStyle.label} settings`} eyebrow={kindStyle.label} eyebrowIconName={kindStyle.iconName} onClose={onClose} placement="floating">
      <div className="node-panel-identity">
        <IconTile iconName={node.iconName} />
        <span>
          <span className="node-panel-title">{node.title}</span>
          <span className="node-panel-subtitle">{node.subtitle}</span>
        </span>
        <button type="button" className="node-panel-change">
          Change
        </button>
      </div>
      <label className="node-panel-field">
        <SectionHeading title="Instructions" size="small" />
        <textarea className="node-panel-textarea" defaultValue={node.instructions} />
      </label>
      <section>
        <SectionHeading title="Settings" size="small" />
        <DetailList layout="boxed" items={node.details} />
      </section>
      <footer className="node-panel-footer">
        <Button variant="ghost">Delete step</Button>
        <Button variant="glass">Done</Button>
      </footer>
    </SidePanel>
  );
};
