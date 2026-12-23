import { BrowserRouter, Routes, Route, Navigate } from "react-router"
import LoginPage from "./pages/LoginPage"
import ForgotPasswordPage from "./pages/ForgotPasswordPage"
import ToastProvider from "./components/ui/ToastProvider"
import AuthProvider from "./features/auth/AuthProvider"

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/lupa-password" element={<ForgotPasswordPage />} />
            {/*
              Route dibawah digunakan untuk fallback jika url yang diakses pengguna tidak ditemukan.
              Browser otomatis akan dialihkan ke-url /login, jika halaman diroute / ada, sesuaikan route dibawah untuk mengarahkan ke view terkait.
            */}
            <Route path="*" element={<Navigate to='/login' replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  )
}

export default App
