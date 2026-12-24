import type { ComponentProps } from "react"

type FormInputProps = ComponentProps<'input'> & {
    id: string
    isError?: boolean
}

export default function FormInput({
    id,
    isError = false,
    type,
    placeholder,
    className = '',
    ...rest
}: FormInputProps) {
    return (
        <input
            id={id}
            type={type}
            placeholder={type === 'password' ? '••••••••' : placeholder}
            aria-invalid={isError || undefined}
            className={`px-3.5 h-11 border border-solid rounded-lg outline-none focus:border-blue-100
                ${isError ? 'text-input-value-error border-failed' : 'text-primary border-gray-50'}
                ${className}`}
            {...rest}
        />
    )
}