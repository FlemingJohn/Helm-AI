import { Button } from "../../../../shared/components/Button/Button";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { SaveWorkflowBlockProps } from "../../interfaces/chat";

export const SaveWorkflowBlock = ({ block, onSave }: SaveWorkflowBlockProps) => (
  <div className="chat-save-workflow">
    <span className="chat-save-workflow-note">
      <StudioIcon name="retry" size={14} />
      {block.note}
    </span>
    <Button variant="glass" onClick={() => onSave(block)}>
      <StudioIcon name="grid" size={13} />
      Save as a workflow
    </Button>
  </div>
);
