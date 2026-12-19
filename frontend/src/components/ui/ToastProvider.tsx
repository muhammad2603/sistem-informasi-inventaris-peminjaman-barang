import { useState } from "react"
import ToastNotification, { type ToastNotificationData } from "./ToastNotification"
import { ToastContext } from "./toast-context"

export default function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toast, setToast] = useState<ToastNotificationData | null>(null)

    function showToast(type: ToastNotificationData['type'], message: string) {
        setToast({ id: Date.now(), type, message })
    }

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {toast && (
                <ToastNotification
                    key={toast.id}
                    type={toast.type}
                    message={toast.message}
                    onDone={() => setToast(null)}
                />
            )}
        </ToastContext.Provider>
    )
}