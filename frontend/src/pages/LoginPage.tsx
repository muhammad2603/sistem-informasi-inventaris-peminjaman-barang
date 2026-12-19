import FormInput from "../components/ui/Input";
import LabelInput from "../components/ui/LabelInput";
import Button from "../components/ui/Button";
import LogoCircle from "../components/layouts/LogoCircle";

export default function LoginPage() {
    return (
        <>
            <title>Login | SiJARANG</title>
            <meta name="description" content="Halaman login Aplikasi Sistem Informasi Inventaris Peminjaman Barang Setwan Kabupaten Batang Hari." />

            <div className="wrapper h-screen grid grid-cols-2">
                <div className="left-side flex justify-center items-center bg-blue-50">
                    <div className="flex flex-col gap-6 w-102.5">
                        <div className="form-head flex flex-col gap-2 text-center">
                            <h1 className="font-semibold text-primary text-lg leading-lg">Login ke Akun Anda</h1>
                            <p className="text-secondary text-md">Masukkan username dan password akun untuk mengakses dashboard.</p>
                        </div>
                        <div className="username-field flex flex-col gap-2">
                            <LabelInput inputId='username'>Username</LabelInput>
                            <FormInput id='username' type='email' placeholder='user@example.com' autoFocus={true} />
                        </div>
                        <div className="password-field flex flex-col gap-2">
                            <div className="labels-field flex justify-between">
                                <LabelInput inputId='password'>Password</LabelInput>
                                <a href="/lupa-password" className="font-medium text-xs hover:underline">Lupa password?</a>
                            </div>
                            <FormInput id='password' type='password' />
                        </div>
                        <Button type='button' variant='primary'>Login</Button>
                    </div>
                </div>
                <div className="right-side bg-gray-100 relative">
                    <LogoCircle />
                </div>
            </div>
        </>
    )
}