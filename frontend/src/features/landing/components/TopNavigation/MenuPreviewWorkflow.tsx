import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { menuWorkflowNodes } from "../../content/menuPreviewContent";

export const MenuPreviewWorkflow = () => (
  <div className="menu-preview-workflow">
    {menuWorkflowNodes.map((node) => (
      <div key={node.title} className="menu-mini-node">
        <p className="menu-mini-node-kind">
          <StudioIcon name={node.iconName} size={10} />
          {node.kind}
        </p>
        <p className="menu-mini-node-title">{node.title}</p>
        <p className="menu-mini-node-subtitle">{node.subtitle}</p>
        {node.rows.map((row) => (
          <p key={row.label} className="menu-mini-node-row">
            <span>{row.label}</span>
            <span>{row.value}</span>
          </p>
        ))}
      </div>
    ))}
  </div>
);
