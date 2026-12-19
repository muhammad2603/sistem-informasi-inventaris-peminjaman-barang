import { useRef } from "react"

type CodeInputProps = {
    codeLength: number
    code: string[]
    onChange: (code: string[]) => void
}

export default function CodeInput({ codeLength, code, onChange }: CodeInputProps) {
    const inputsCodeRef = useRef<(HTMLInputElement | null)[]>([])

    function handleChange(index: number, value: string) {
        if (/\D/.test(value)) return

        const next = [...code]
        next[index] = value.slice(-1)
        onChange(next)

        if (value && index < codeLength - 1) {
            inputsCodeRef.current[index + 1]?.focus()
        }
    }

    function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Backspace' && !code[index] && index > 0) {
            inputsCodeRef.current[index - 1]?.focus()
        }
    }

    function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
        e.preventDefault()
        const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, codeLength)
        if (!digits) return
        onChange(Array.from({ length: codeLength }, (_, i) => digits[i] ?? ''))
        inputsCodeRef.current[Math.min(digits.length, codeLength - 1)]?.focus()
    }

    return (
        <div className="code-field flex justify-center gap-6">
            {code.map((digit, i) => (
                <input
                    key={i}
                    ref={(el) => { inputsCodeRef.current[i] = el }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    autoFocus={i === 0}
                    value={digit}
                    placeholder="X"
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    onPaste={handlePaste}
                    className="w-17.5 h-17.5 font-semibold text-primary text-center text-lg border-2 border-solid border-gray-50 outline-none rounded-lg"
                />
            ))}
        </div>
    )
}