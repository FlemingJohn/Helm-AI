import { ConfirmDialog } from "../../../../shared/components/ConfirmDialog/ConfirmDialog";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { SendQuoteDialogProps } from "../../interfaces/quotation";

export const SendQuoteDialog = ({ quotationNumber, approver, totalInRupees, onConfirm, onCancel }: SendQuoteDialogProps) => (
  <ConfirmDialog
    iconName="shield"
    iconTone="approval"
    title={`Send ${quotationNumber} for approval?`}
    description={`${approver} gets the draft for ${formatRupees(totalInRupees)} before tax. The client sees nothing until it's approved, and you can still change the margin if they send it back.`}
    confirmLabel="Send for approval"
    onConfirm={onConfirm}
    onCancel={onCancel}
  />
);
