import { useEffect } from "react";
import type { ToastItemProps } from "../../interfaces/toast";
import { IconButton } from "../IconButton/IconButton";
import { StudioIcon } from "../Icons/StudioIcon";

const toastIcons = { success: "check", error: "alert", info: "spark" } as const;

export const ToastItem = ({ toast, onDismiss }: ToastItemProps) => {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(toast.id), 4200);
    return () => window.clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <div className={`toast toast-${toast.tone}`} role={toast.tone === "error" ? "alert" : "status"}>
      <span className="toast-icon">
        <StudioIcon name={toastIcons[toast.tone]} size={14} />
      </span>
      <div className="toast-text">
        <p className="toast-title">{toast.title}</p>
        {toast.description ? <p className="toast-description">{toast.description}</p> : null}
      </div>
      <IconButton iconName="close" label="Dismiss" iconSize={14} onClick={() => onDismiss(toast.id)} />
    </div>
  );
};
