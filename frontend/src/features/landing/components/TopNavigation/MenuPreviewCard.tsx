import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TexturedBackdrop } from "../../../../shared/components/TexturedBackdrop/TexturedBackdrop";
import type { MenuPreviewCardProps } from "../../interfaces/navigation";
import { MenuPreviewStages } from "./MenuPreviewStages";
import { MenuPreviewWorkflow } from "./MenuPreviewWorkflow";

export const MenuPreviewCard = ({ preview, onSelectTarget }: MenuPreviewCardProps) => (
  <div className="menu-preview-card">
    <TexturedBackdrop tone={preview.tone} />
    <div className="menu-preview-stage">
      {preview.variant === "workflow" ? <MenuPreviewWorkflow /> : <MenuPreviewStages />}
    </div>
    <div className="menu-preview-footer">
      <p className="menu-preview-title">{preview.title}</p>
      {preview.description ? <p className="menu-preview-description">{preview.description}</p> : null}
      <button type="button" className="menu-preview-action" onClick={() => onSelectTarget(preview.targetId)}>
        {preview.actionLabel}
        <StudioIcon name="arrow-right" size={14} />
      </button>
    </div>
  </div>
);
