import { Navigate, Outlet } from "react-router"
import { useAuth } from "../features/auth/auth-context"

export default function GuestRoute() {
    const { user, isLoading } = useAuth()

    if (isLoading) {
        return <p className="h-screen flex justify-center items-center">Memuat...</p>
    }

    if (user) {
        return <Navigate to='/dashboard' replace />
    }

    return <Outlet />
}