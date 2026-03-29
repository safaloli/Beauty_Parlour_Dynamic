import type { ReactNode } from "react"

export interface IFormLabelProps {
    htmlFor?: string,
    label: ReactNode,
    className?: string,
}

export const FormLabel = ({ htmlFor, label, className = "" }: Readonly<IFormLabelProps>) => {
    return (<>
        <label className={`font-label block text-xs font-bold text-on-surface-variant ml-1 ${className}`} htmlFor={htmlFor}>
            {label}
        </label>
    </>)
}