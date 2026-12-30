import { ConfirmDialog } from "../../../../shared/components/ConfirmDialog/ConfirmDialog";
import type { DropTenderDialogProps } from "../../interfaces/tenderScout";

export const DropTenderDialog = ({ tenderTitle, onConfirm, onCancel }: DropTenderDialogProps) => (
  <ConfirmDialog
    iconName="close"
    iconTone="negative"
    title="Mark this tender as no bid?"
    description={`${tenderTitle} moves to Dropped. Helm uses this to score similar tenders lower, and you can bring it back from the Dropped filter.`}
    confirmLabel="No bid"
    onConfirm={onConfirm}
    onCancel={onCancel}
  />
);
