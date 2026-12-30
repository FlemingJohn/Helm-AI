import { useCallback, useMemo, useRef, useState } from "react";
import type { ToastMessage, ToastProviderProps, ToastRequest } from "../../interfaces/toast";
import { ToastContext } from "./ToastContext";
import { ToastItem } from "./ToastItem";
import "../../styles/Toast.css";

export const ToastProvider = ({ children }: ToastProviderProps) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const nextToastId = useRef(1);

  const showToast = useCallback((request: ToastRequest) => {
    const toastId = nextToastId.current;
    nextToastId.current += 1;
    setToasts((currentToasts) => [...currentToasts, { id: toastId, ...request }]);
  }, []);

  const dismissToast = useCallback((toastId: number) => {
    setToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== toastId));
  }, []);

  const contextValue = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div className="toast-viewport" aria-live="polite">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismissToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};
