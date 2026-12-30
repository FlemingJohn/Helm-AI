import type { ReactNode } from "react";

export type ModalSize = "small" | "large";

export interface ModalProps {
  label: string;
  size: ModalSize;
  onClose: () => void;
  children: ReactNode;
}
