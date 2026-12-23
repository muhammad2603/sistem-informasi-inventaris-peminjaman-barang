import { useEffect, useState } from "react"
import { AuthContext, type AuthUser } from "./auth-context"

export default function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function restoreSession() {
            try {
                const res = await fetch('/api/me')
                if (res.ok) {
                    const data = await res.json()
                    setUser(data)
                }
            } catch {
                // user akan terisi sebagai null.
            } finally {
                setIsLoading(false)
            }
        }
        restoreSession()
    }, [])

    function login(nextUser: AuthUser) {
        setUser(nextUser)
    }

    async function logout() {
        try {
            await fetch('/api/logout', { method: 'POST' })
        } finally {
            setUser(null)
        }
    }

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}