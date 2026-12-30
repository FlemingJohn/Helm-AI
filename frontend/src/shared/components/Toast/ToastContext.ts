import { createContext } from "react";
import type { ToastContextValue } from "../../interfaces/toast";

export const ToastContext = createContext<ToastContextValue>({ showToast: () => undefined });
