import { useState } from "react"
import { getPasswordStrength } from "../../utils/password"
import LabelInput from "../../components/ui/LabelInput"
import FormInput from "../../components/ui/Input"
import Button from "../../components/ui/Button"
import PasswordStrongIndicator from "../../components/layouts/PasswordStrongIndicator"

type SetNewPasswordStepProps = {
    resetToken: string
}

export default function SetNewPasswordStep({ resetToken }: SetNewPasswordStepProps) {
    const [isLoading, setIsLoading] = useState(false)
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')

    const { score, isValid } = getPasswordStrength(newPassword)
    const isMatch = (newPassword === confirmPassword)
    const canResetPassword = (isValid && isMatch && confirmPassword !== '' && !isLoading)

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        try {
            const res = await fetch('/api/auth/reset-password', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resetToken, newPassword })
            })
            const data = await res.json().catch(() => null)

            if (!res.ok) {
                setError(data?.message ?? 'Gagal mereset password.')
                return
            }

            // TODO: Setelah reset password berhasil, arahkan pengguna ke-halaman login.
        } catch {
            setError("Gagal terhubung ke server!")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-102.5">
            <div className="form-head flex flex-col gap-2 text-center">
                <h1 className="font-semibold text-primary text-lg leading-lg">Atur Password Baru</h1>
                <p className="text-secondary text-md">Password minimal 8 karakter, setidaknya satu huruf kecil dan besar, dan satu simbol.</p>
            </div>
            <div className="new-password-field flex flex-col gap-2">
                <LabelInput inputId='newPassword'>Password Baru</LabelInput>
                <FormInput
                    id='newPassword'
                    type='password'
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    autoFocus={true}
                />
                <PasswordStrongIndicator score={score} />
            </div>
            <div className="confirm-password-field flex flex-col gap-2">
                <LabelInput inputId='confirmPassword'>Ulangi Password</LabelInput>
                <FormInput
                    id='confirmPassword'
                    type='password'
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
                {confirmPassword && !isMatch && (
                    <p className="text-sm text-red-500">Password tidak cocok.</p>
                )}
            </div>
            {error && (
                <p className="text-sm text-red-500">{error}</p>
            )}
            <Button type="submit" variant="primary" disabled={!canResetPassword}>
                {isLoading ? 'Tunggu Sebentar...' : 'Reset Password'}
            </Button>
        </form>
    )
}