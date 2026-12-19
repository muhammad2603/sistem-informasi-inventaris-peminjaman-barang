import { useState } from "react";
import LabelInput from "../../components/ui/LabelInput";
import FormInput from "../../components/ui/Input";
import Button from "../../components/ui/Button";

type EmailStepProps = {
    onSuccess: (email: string) => void
}

export default function EmailStep({ onSuccess }: EmailStepProps) {
    const [email, setEmail] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    function handleBackToLoginPage() {
        location.replace('/login')
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        try {
            // TODO: Fetch belum diterapkan, karena BE belum disiapkan.
            const res = await fetch('/api/forgot-password/verification/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            })
            if (!res.ok) {
                const data = await res.json().catch(() => null)
                setError(data?.message ?? 'Gagal mengirim kode! Coba lagi.')
                return
            }
            onSuccess(email)
        } catch {
            setError('Tidak dapat terhubung ke server!')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-102.5">
            <div className="form-head flex flex-col gap-2 text-center">
                <h1 className="font-semibold text-primary text-lg leading-lg">Lupa Password?</h1>
                <p className="text-secondary text-md">Tidak perlu bingung, ikuti instruksi untuk mengganti password step-by-step.</p>
            </div>
            <div className="email-field flex flex-col gap-2">
                <LabelInput inputId='email'>Email</LabelInput>
                <FormInput
                    id='email'
                    type='email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='user@example.com'
                    autoFocus={true}
                    required
                    disabled={isLoading}
                />
            </div>
            {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
            <div className="btn-actions flex flex-col gap-3">
                <Button type="submit" variant="primary" disabled={isLoading}>
                    {isLoading ? "Mengirim..." : "Reset Password"}
                </Button>
                <Button type="button" variant="secondary" onClick={handleBackToLoginPage}>Kembali ke Halaman Login</Button>
            </div>
        </form>
    )
}