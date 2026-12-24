import { BrowserRouter, Routes, Route, Navigate } from "react-router"
import LoginPage from "./pages/LoginPage"
import ForgotPasswordPage from "./pages/ForgotPasswordPage"
import ToastProvider from "./components/ui/ToastProvider"
import AuthProvider from "./features/auth/AuthProvider"
import ProtectedRoute from "./components/ProtectedRoute"
import GuestRoute from "./components/GuestRoute"

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<GuestRoute />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/lupa-password" element={<ForgotPasswordPage />} />
            </Route>
            <Route element={<ProtectedRoute />}>
              {/* Dashboard Protected Route Pages */}
            </Route>
            {/*
              Route dibawah digunakan untuk fallback jika url yang diakses pengguna tidak ditemukan.
              Browser otomatis akan dialihkan ke-url /login, jika halaman diroute / ada, sesuaikan route dibawah untuk mengarahkan ke view terkait.
            */}
            <Route path="*" element={<Navigate to='/login' replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider >
  )
}

export default App
