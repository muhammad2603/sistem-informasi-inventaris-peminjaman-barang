import { useState } from "react"
import CodeInput from "./CodeInput"
import Button from "../../components/ui/Button"
import { censorEmail } from "../../utils/string"

type VerificationCodeStepProps = {
    email: string
    onSuccess: (resetToken: string) => void
}

type Toast = {
    id: number
    type: "success" | "error"
    message: string
}

const CODE_LENGTH = 4

export default function VerificationCodeStep({ email, onSuccess }: VerificationCodeStepProps) {
    const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(''))
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const isComplete = code.every(Boolean)

    const [toast, setToast] = useState<Toast | null>(null)

    function showToast(type: Toast['type'], message: string) {
        setToast({ id: Date.now(), type, message })
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        try {
            const res = await fetch('/api/forgot-password/verification/check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, code: code.join('') }),
            })
            const data = await res.json().catch(() => null)

            if (!res.ok) {
                setError(data?.message ?? 'Kode salah atau telah kedaluwarsa.')
                return
            }

            onSuccess(data.resetToken)
        } catch {
            setError("Tidak dapat terhubung ke server!")
        } finally {
            setIsLoading(false)
        }
    }

    async function handleResend(e: React.MouseEvent<HTMLButtonElement>) {
        e.preventDefault()

        try {
            const res = await fetch("/api/forgot-password/verification/resend", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            })
            const data = await res.json().catch(() => null)

            if (!res.ok) {
                showToast('error', data?.message ?? 'Gagal mengirim kode.')
                return
            }

            showToast('success', 'Kode berhasil dikirim kembali! Cek email atau difolder spam.')
        } catch {
            showToast('error', 'Gagal terhubung ke server!')
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-102.5">
                <div className="form-head flex flex-col gap-2 text-center">
                    <h1 className="font-semibold text-primary text-lg leading-lg">Kode Verifikasi</h1>
                    <p className="text-secondary text-md">Kami mengirim kode reset password ke-email <span className="font-semibold">{censorEmail(email)}</span>.</p>
                </div>
                <CodeInput
                    codeLength={CODE_LENGTH}
                    code={code}
                    onChange={setCode}
                />
                {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
                <Button type="submit" variant="primary" disabled={isLoading || !isComplete}>
                    {isLoading ? "Memeriksa..." : "Verifikasi"}
                </Button>
                <p className="text-secondary text-center text-sm">
                    Tidak menerima kode?
                    &nbsp;
                    <button type="button" onClick={handleResend} className="font-semibold underline cursor-pointer disabled:cursor-not-allowed disabled:opacity-40">Kirim ulang</button>.
                </p>
            </form>
            {toast &&
                <div
                    key={toast.id}
                    onAnimationEnd={() => setToast(null)}
                    className={`notification-toast fixed bottom-3 left-1/2 -translate-x-1/2 animate-toast ${(toast.type === 'error') ? 'bg-failed' : 'bg-success'} rounded-md z-50`}
                >
                    <p
                        role={(toast.type === 'error') ? 'alert' : 'status'}
                        className="py-2.5 px-4 font-medium text-sm tracking-wide text-white"
                    >
                        {toast.message}
                    </p>
                </div>
            }
        </>
    )
}