import { createContext, useContext } from "react";
import type { ToastNotificationData } from "./ToastNotification";

type ToastContextValue = {
    showToast: (type: ToastNotificationData['type'], message: string) => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast() {
    const ctx = useContext(ToastContext)
    if (!ctx) throw new Error('useToast harus dipakai di dalam <ToastProvider>')
    return ctx
}