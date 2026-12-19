export type ToastNotificationData = {
    id: number
    type: 'success' | 'error'
    message: string
}

type ToastNotificationProps = Omit<ToastNotificationData, 'id'> & {
    onDone: () => void
}

export default function ToastNotification({ type, message, onDone }: ToastNotificationProps) {
    return (
        <div
            onAnimationEnd={onDone}
            className={`notification-toast fixed bottom-3 left-1/2 -translate-x-1/2 animate-toast ${(type === 'error') ? 'bg-failed' : 'bg-success'} rounded-md z-50`}
        >
            <p
                role={(type === 'error') ? 'alert' : 'status'}
                className="py-2.5 px-4 font-medium text-sm tracking-wide text-white"
            >
                {message}
            </p>
        </div>
    )
}