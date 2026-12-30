import { Link } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { IconButton } from "../../../../shared/components/IconButton/IconButton";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { Tag } from "../../../../shared/components/Tag/Tag";
import type { EditorHeaderProps } from "../../interfaces/workflowEditor";
import "../../styles/EditorHeader.css";

export const EditorHeader = ({ workflowName, hasUnsavedChanges }: EditorHeaderProps) => (
  <header className="editor-header">
    <Link to="/studio/workflows" className="editor-header-back" aria-label="Back to workflow templates">
      <StudioIcon name="arrow-left" />
    </Link>
    <span className="editor-header-divider" />
    <IconTile iconName="run" size="small" />
    <div className="editor-header-text">
      <div className="editor-header-name-row">
        <h1 className="editor-header-name">{workflowName}</h1>
        <IconButton iconName="pencil" label="Rename workflow" iconSize={14} />
        {hasUnsavedChanges ? <Tag label="Unsaved changes" tone="warning" /> : null}
      </div>
      <p className="editor-header-subtitle">Runs for every new enquiry mail · project Sample Patrol Boat 32</p>
    </div>
    <div className="editor-header-actions">
      <Button variant="glass">Test run</Button>
      <Button variant="solid">Save workflow</Button>
    </div>
  </header>
);
