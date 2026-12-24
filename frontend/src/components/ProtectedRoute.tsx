import { Navigate, Outlet } from "react-router"
import { useAuth } from "../features/auth/auth-context"

export default function ProtectedRoute() {
    const { user, isLoading } = useAuth()

    if (isLoading) {
        return <p className="h-screen flex justify-center items-center">Memuat...</p>
    }

    if (!user) {
        return <Navigate to='/login' replace />
    }

    return <Outlet />
}