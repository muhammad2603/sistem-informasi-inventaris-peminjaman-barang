import { useState } from "react"
import { useNavigate } from "react-router"
import FormInput from "../components/ui/Input"
import LabelInput from "../components/ui/LabelInput"
import Button from "../components/ui/Button"
import LogoCircle from "../components/layouts/LogoCircle"
import { isValidEmail } from "../utils/string"
import { useAuth, type AuthUser } from "../features/auth/auth-context"
import { useToast } from "../components/ui/toast-context"

// TODO:
/**
 * 1. Buat endpoint /api/me disisi back-end untuk mengambil kredensial login yang masih aktif.
 * 2. Buat state untuk input invalid: border dan text diisi dengan warna merah.
 */

type LoginResponse = {
    status: string
    message: string
    user: AuthUser
}

function getUsernameError(value: string): string {
    if (value === '') return 'Isi Email Anda.'
    if (value.length >= 254) return 'Username tidak boleh lebih dari 254 karakter!'
    if (!isValidEmail(value)) return 'Email tidak valid.'
    return ''
}

export default function LoginPage() {
    const navigate = useNavigate()

    const { showToast } = useToast()
    const { login } = useAuth()

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const usernameError = getUsernameError(username)
    const isValid = (usernameError === '' && password !== '')

    async function handleLogin(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { "Content-Type": 'application/json' },
                body: JSON.stringify({ username, password })
            })
            const data: LoginResponse | null = await res.json().catch(() => null)
            if (!res.ok || !data?.user) {
                showToast('error', data?.message ?? 'Login gagal.')
                return
            }
            login(data.user)
            navigate('/dashboard', { replace: true })
        } catch {
            showToast('error', 'Gagal terhubung ke server.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            <title>Login | SiJARANG</title>
            <meta name="description" content="Halaman login Aplikasi Sistem Informasi Inventaris Peminjaman Barang Setwan Kabupaten Batang Hari." />

            <div className="wrapper h-screen grid grid-cols-2">
                <div className="left-side flex justify-center items-center bg-blue-50">
                    <form onSubmit={handleLogin} className="flex flex-col gap-6 w-102.5">
                        <div className="form-head flex flex-col gap-2 text-center">
                            <h1 className="font-semibold text-primary text-lg leading-lg">Login ke Akun Anda</h1>
                            <p className="text-secondary text-md">Masukkan username dan password akun untuk mengakses dashboard.</p>
                        </div>
                        <div className="username-field flex flex-col gap-2">
                            <LabelInput inputId='username'>Username</LabelInput>
                            <FormInput
                                id="username"
                                type='email'
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder='user@example.com'
                                autoFocus={true}
                                required
                            />
                            {usernameError && <p className="text-sm text-red-500" role="alert">{usernameError}</p>}
                        </div>
                        <div className="password-field flex flex-col gap-2">
                            <div className="labels-field flex justify-between">
                                <LabelInput inputId='password'>Password</LabelInput>
                                <a href="/lupa-password" className="font-medium text-xs hover:underline" tabIndex={-1}>Lupa password?</a>
                            </div>
                            <FormInput
                                id="password"
                                type='password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <Button type='submit' variant='primary' disabled={isLoading || !isValid}>
                            {isLoading ? 'Sedang Login...' : 'Login'}
                        </Button>
                        {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
                    </form>
                </div>
                <div className="right-side bg-gray-100 relative">
                    <LogoCircle />
                </div>
            </div>
        </>
    )
}