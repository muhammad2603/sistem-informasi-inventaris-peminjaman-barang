import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        {/*
          Route dibawah digunakan untuk fallback jika url yang diakses pengguna tidak ditemukan.
          Browser otomatis akan dialihkan ke-url /login, jika halaman diroute / ada, sesuaikan route dibawah untuk mengarahkan ke view terkait.
          */}
        <Route path="*" element={<Navigate to='/login' replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
