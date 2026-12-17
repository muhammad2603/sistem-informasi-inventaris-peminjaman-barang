import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<'button'> & {
    variant?: "primary" | "secondary" | undefined
}

export default function Button({ children, variant = 'primary', ...rest }: ButtonProps) {
    let styles: string = '';
    switch (variant) {
        case 'primary':
            styles = 'bg-blue-100 text-white hover:bg-blue-200';
            break;
        case 'secondary':
            styles = 'bg-white border border-gray-50 text-gray-400 hover:bg-gray-hover disabled:border disabled:border-solid disabled:border-[#E2E8F0]';
            break;
    }
    
    return (
        <button
            className={`py-2.5 px-4 font-semibold text-sm leading-sm rounded-sm cursor-pointer transition-colors duration-75 ease-out disabled:cursor-not-allowed disabled:bg-btn-disabled disabled:text-gray-300 ${styles}`}
            {...rest}
        >
            {children}
        </button>
    )
}