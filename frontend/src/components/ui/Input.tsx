type FormInputProps = {
    id: string
    type?: string
    placeholder?: string
    autoFocus?: boolean
}

export default function FormInput({ id, type = 'text', placeholder = '', autoFocus = false }: FormInputProps) {
    return (
        <input
            id={id}
            type={type}
            placeholder={placeholder}
            autoFocus={autoFocus}
            className="px-3.5 h-11 text-primary border border-solid border-gray-50 rounded-lg outline-none focus:border-blue-100"
        />
    )
}