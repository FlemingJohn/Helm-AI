import type { ReactNode } from "react";
import type { StudioIconName } from "./icon";
import type { IconTileTone } from "./iconTile";

export interface ConfirmDialogProps {
  iconName: StudioIconName;
  iconTone?: IconTileTone;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  children?: ReactNode;
}
