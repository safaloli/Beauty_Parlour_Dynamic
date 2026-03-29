import { useController } from "react-hook-form";

export interface IFormInputProps {
    name: string;
    className?: string;
    id?: string;
    control: any;
    type?: string;
    placeholder?: string;
    errMsg?: string;
}

export interface IFormCheckBox {
    name: string;
    id?: string;
    className?: string;
    control: any;
}
export const FormInput = ({ name, id, className, control, type = "text", placeholder = "", errMsg = "" }: Readonly<IFormInputProps>) => {
    const { field } = useController({
        name: name,
        control: control
    })
    return (<>
        <input
            type={type}
            id={id}
            {...field}
            placeholder={placeholder}
            className={`block w-full pl-12 pr-4 py-4 bg-surface-container-low border-0 focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest rounded-DEFAULT text-on-surface placeholder-outline transition-all duration-300 ${className}`}
        />
        <span className="text-sm italic text-red-600 dark:text-red-300">
            {errMsg}
        </span>
    </>)
}

export const FormCheckBox = ({ name, id, className, control }: Readonly<IFormCheckBox>) => {
    const { field } = useController({
        name: name,
        control: control
    })

    return (<>
        <input
            type="checkbox"
            id={id}
            {...field}
            className={`h-4 w-4 rounded-xl border-outline-variant text-primary focus:ring-primary transition-all cursor-pointer ${className}`}
        />
    </>)
}