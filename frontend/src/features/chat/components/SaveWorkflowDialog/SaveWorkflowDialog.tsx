import { Button } from "../../../../shared/components/Button/Button";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { Modal } from "../../../../shared/components/Modal/Modal";
import type { SaveWorkflowDialogProps } from "../../interfaces/chat";

export const SaveWorkflowDialog = ({ block, onClose, onSave, onEdit }: SaveWorkflowDialogProps) => (
  <Modal label="Save this chat as a workflow" size="small" onClose={onClose}>
    <div className="save-workflow-dialog">
      <h2 className="save-workflow-dialog-title">
        <StudioIcon name="grid" size={16} />
        Save this chat as a workflow
      </h2>
      <MetaLine iconName="info">Helm runs these steps for every new enquiry</MetaLine>
      <p className="save-workflow-dialog-name">{block.workflowName}</p>
      <ol className="save-workflow-dialog-steps">
        {block.steps.map((step) => (
          <li key={step.label}>
            <StudioIcon name={step.iconName} size={14} />
            {step.label}
          </li>
        ))}
      </ol>
      <div className="save-workflow-dialog-actions">
        <Button variant="glass" onClick={onEdit}>
          Edit in the editor
        </Button>
        <Button variant="solid" onClick={onSave}>
          Save workflow
        </Button>
      </div>
    </div>
  </Modal>
);
