import type { ComponentProps } from "react"

type FormInputProps = ComponentProps<'input'> & {
    id: string
}

export default function FormInput({ id, ...rest }: FormInputProps) {
    return (
        <input
            id={id}
            placeholder={(rest.type === 'password') ? '••••••••' : rest.placeholder}
            className="px-3.5 h-11 text-primary border border-solid border-gray-50 rounded-lg outline-none focus:border-blue-100"
            {...rest}
        />
    )
}