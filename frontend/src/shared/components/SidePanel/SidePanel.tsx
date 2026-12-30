import type { SidePanelProps } from "../../interfaces/layout";
import { IconButton } from "../IconButton/IconButton";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/SidePanel.css";

export const SidePanel = ({ label, eyebrow, eyebrowIconName, onClose, placement = "inline", children }: SidePanelProps) => {
  const hasHeader = eyebrow !== undefined || onClose !== undefined;

  return (
    <aside className={`side-panel side-panel-${placement}`} aria-label={label}>
      {hasHeader ? (
        <header className="side-panel-header">
          <span className="side-panel-eyebrow">
            {eyebrowIconName ? <StudioIcon name={eyebrowIconName} size={14} /> : null}
            {eyebrow}
          </span>
          {onClose ? <IconButton iconName="close" label="Close" onClick={onClose} /> : null}
        </header>
      ) : null}
      <div className="side-panel-body">{children}</div>
    </aside>
  );
};
