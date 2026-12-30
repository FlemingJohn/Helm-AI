import type { ReactNode } from "react";

export type ToastTone = "success" | "error" | "info";

export interface ToastMessage {
  id: number;
  tone: ToastTone;
  title: string;
  description?: string;
}

export interface ToastRequest {
  tone: ToastTone;
  title: string;
  description?: string;
}

export interface ToastContextValue {
  showToast: (request: ToastRequest) => void;
}

export interface ToastProviderProps {
  children: ReactNode;
}

export interface ToastItemProps {
  toast: ToastMessage;
  onDismiss: (toastId: number) => void;
}
