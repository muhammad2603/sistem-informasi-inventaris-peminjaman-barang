import { useContext, createContext } from "react"

export type AuthUser = {
    id: number
    username: string
    email: string
}

export type AuthContextValue = {
    user: AuthUser | null
    isLoading: boolean
    login: (user: AuthUser) => void
    logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>')
    return ctx
}