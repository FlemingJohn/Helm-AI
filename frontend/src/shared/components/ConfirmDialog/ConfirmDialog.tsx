import type { ConfirmDialogProps } from "../../interfaces/confirmDialog";
import { Button } from "../Button/Button";
import { IconTile } from "../IconTile/IconTile";
import { Modal } from "../Modal/Modal";
import "../../styles/ConfirmDialog.css";

export const ConfirmDialog = ({
  iconName,
  iconTone = "neutral",
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  children,
}: ConfirmDialogProps) => (
  <Modal label={title} size="small" onClose={onCancel}>
    <div className="confirm-dialog">
      <IconTile iconName={iconName} tone={iconTone} isTinted={iconTone !== "neutral"} />
      <h2 className="confirm-dialog-title">{title}</h2>
      <p className="confirm-dialog-description">{description}</p>
      {children}
      <div className="confirm-dialog-actions">
        <Button variant="ghost" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button variant="solid" autoFocus onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </div>
  </Modal>
);
