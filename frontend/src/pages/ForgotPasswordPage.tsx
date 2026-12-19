import { useState } from "react"
import LogoCircle from "../components/layouts/LogoCircle"
import Stepper from "../components/ui/Stepper"
import EmailStep from "./forgot-password/EmailStep"
import VerificationCodeStep from "./forgot-password/VerificationCodeStep"
import SetNewPasswordStep from "./forgot-password/SetNewPasswordStep"

const STEPS = ["Email", "Kode Verifikasi", "Reset Password"]

export default function ForgotPasswordPage() {
    const [step, setStep] = useState(3)
    const [email, setEmail] = useState('')
    const [resetToken, setResetToken] = useState('')

    return (
        <>
            <title>Reset Password | SiJARANG</title>
            <meta name="description" content="Halaman reset password." />

            <div className="wrapper min-h-screen grid grid-cols-2">
                <div className="relative left-side flex flex-col justify-center items-center bg-blue-50">
                    {step === 1 && (
                        <EmailStep
                            onSuccess={(value) => {
                                setEmail(value)
                                setStep(2)
                            }}
                        />
                    )}
                    {step === 2 && (
                        <VerificationCodeStep
                            email={email}
                            onSuccess={(token) => {
                                setResetToken(token)
                                setStep(3)
                            }}
                        />
                    )}
                    {step === 3 && (
                        <SetNewPasswordStep
                            resetToken={resetToken}
                        />
                    )}
                    <div className="absolute bottom-0 py-2.5 w-full h-32.5 flex justify-center items-center">
                        <Stepper steps={STEPS} currentStep={step} />
                    </div>
                </div>
                <div className="right-side bg-gray-100 relative">
                    <LogoCircle />
                </div>
            </div>
        </>
    )
}