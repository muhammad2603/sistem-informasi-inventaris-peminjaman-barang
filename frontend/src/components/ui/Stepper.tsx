import { Check } from "lucide-react";

type StepperProps = {
    steps: string[]
    currentStep: number
}

export default function Stepper({ steps, currentStep }: StepperProps) {
    return (
        <ol className="flex items-center gap-15">
            {steps.map((label, index) => {
                const number = index + 1
                const isDone = number < currentStep
                const isActive = number === currentStep
                const isLast = number === steps.length

                return (
                    <li key={label} className="flex flex-col gap-3.5 w-30">
                        <div className="flex justify-center w-full">
                            <div
                                className={`relative flex justify-center items-center w-10 h-10 shrink-0 rounded-full border-2 font-semibold text-md
                                ${isDone ? 'bg-success border-success text-white' : ''}
                                ${isActive ? 'border-blue-100 text-blue-100 bg-white' : ''}
                                ${!isDone && !isActive ? 'border-gray-50 text-secondary bg-white' : ''}`}
                                aria-current={isActive ? 'step' : undefined}
                            >
                                {isDone ? <Check strokeWidth={2} color="#fff" /> : number}
                                {!isLast && (
                                    <div className={`absolute top-1/2 left-full ml-[1.5px] w-35 h-0.5 ${isDone ? 'bg-success' : 'bg-gray-50'}`} />
                                )}
                            </div>
                        </div>
                        <span className={`text-center text-sm font-semibold ${isDone ? 'text-success' : isActive ? 'text-blue-100' : 'text-secondary'}`}>
                            {label}
                        </span>
                    </li>
                )
            })}
        </ol>
    )
}