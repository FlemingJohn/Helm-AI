import { ConfirmDialog } from "../../../../shared/components/ConfirmDialog/ConfirmDialog";
import type { DecisionDialogProps } from "../../interfaces/workflowRun";

export const DecisionDialog = ({ decision, onConfirm, onCancel }: DecisionDialogProps) => {
  if (decision.kind === "approve") {
    return (
      <ConfirmDialog
        iconName="shield"
        iconTone="approval"
        title={`Approve ${decision.title}?`}
        description="The workflow moves to its next step and sends the result on. Every approval is kept in the run history."
        confirmLabel="Approve"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    );
  }

  return (
    <ConfirmDialog
      iconName="retry"
      iconTone="condition"
      title={`Send back ${decision.title}?`}
      description={`${decision.requestedBy} gets your note and makes a new draft for ${decision.approver}.`}
      confirmLabel="Send back"
      onConfirm={onConfirm}
      onCancel={onCancel}
    >
      <textarea className="confirm-dialog-note" aria-label="What should change" placeholder="What should change? For example, use the November rate sheet." />
    </ConfirmDialog>
  );
};
