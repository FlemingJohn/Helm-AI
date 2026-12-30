import { ConfirmDialog } from "../../../../shared/components/ConfirmDialog/ConfirmDialog";
import type { ConnectDialogProps } from "../../interfaces/integrations";

export const ConnectDialog = ({ integration, onConfirm, onCancel }: ConnectDialogProps) => (
  <ConfirmDialog
    iconName={integration.iconName}
    iconTone="action"
    title={`Connect ${integration.name}?`}
    description={`${integration.usedBy.join(" and ")} will be able to: ${integration.access.join(", ").toLowerCase()}. You can disconnect it at any time from this page.`}
    confirmLabel="Connect"
    onConfirm={onConfirm}
    onCancel={onCancel}
  />
);
