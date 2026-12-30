import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { menuStageRows } from "../../content/menuPreviewContent";

export const MenuPreviewStages = () => (
  <div className="menu-preview-window">
    <div className="menu-preview-window-bar">
      <span className="menu-window-dot menu-window-dot-red" />
      <span className="menu-window-dot menu-window-dot-amber" />
      <span className="menu-window-dot menu-window-dot-green" />
    </div>
    {menuStageRows.map((row) => (
      <div key={row.stage} className="menu-preview-window-row">
        <span className="menu-preview-window-stage">
          <StudioIcon name={row.iconName} size={12} />
          {row.stage}
        </span>
        <span className="menu-preview-window-label">{row.label}</span>
      </div>
    ))}
  </div>
);
