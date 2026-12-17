type LabelInputProps = {
    children: React.ReactNode
    inputId: string
}

export default function LabelInput({ children, inputId }: LabelInputProps) {
    return (
        <label htmlFor={inputId} className="w-fit font-semibold text-sm tracking-wide">
            {children}
        </label>
    )
}