import { ConfirmDialog } from "../../../../shared/components/ConfirmDialog/ConfirmDialog";
import type { SignOffDialogProps } from "../../interfaces/hullRuleCheck";

export const SignOffDialog = ({ failingCount, signOffBy, onConfirm, onCancel }: SignOffDialogProps) => (
  <ConfirmDialog
    iconName="shield"
    iconTone="approval"
    title="Send this report for sign-off?"
    description={
      failingCount > 0
        ? `${failingCount} findings still fail. ${signOffBy} will see them in the report. You can also fix the drawing and check again first.`
        : `${signOffBy} gets the report. Everything passed.`
    }
    confirmLabel="Send for sign-off"
    onConfirm={onConfirm}
    onCancel={onCancel}
  />
);
