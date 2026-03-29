import type { ReactNode } from "react";
import { NavLink } from "react-router";
import { Link } from "react-router"


export interface ILinkButtonProps {
    to: string;
    className?: string;
    title: ReactNode;
    iconName?: string;
}

export interface IFormActionButtonProps {
    title: ReactNode;
    className?: string;
    iconName?: string;
    disabled?: boolean;
}

export const Icon = ({ iconName, className }: Readonly<{ iconName: string, className?: string }>) => {
    return (<>
        <span className={`material-symbols-outlined text-xl pointer-events-none ${className}`}>
            {iconName}
        </span>
    </>)
}

export const IconButton = ({ iconName, className }: Readonly<{ iconName: string, className?: string }>) => {
    return (<>
        <button
            className={`flex items-center text-outline hover:text-primary transition-colors ${className}`}
            type="button"
        >
            <Icon iconName={iconName} />
        </button>
    </>)
}

export const FormActionButton = ({ title, iconName, className, disabled }: Readonly<IFormActionButtonProps>) => {
    return (<>
        <button
            type="submit"
            disabled={disabled}
            className={`w-full py-4 bg-primary text-on-primary font-headline font-bold rounded-xl shadow-lg hover:shadow-xl hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group ${className}`}
        >
            <span>{title}</span>
            {
                iconName &&
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1" data-icon="arrow_forward">{iconName}</span>
            }
        </button>
    </>)
}

export const LinkButton = ({ to, className, title, iconName }: Readonly<ILinkButtonProps>) => {
    return (<>
        <Link
            className={` font-semibold font-headline inline-flex items-center gap-2 text-primary transition-all ${className}`}
            to={to}
        >
            {
                iconName &&
                <Icon iconName={iconName} />
            }
            {title}
        </Link>
    </>)
}

export const AdminNavLinkBtn = ({ to, title, iconName, className }: Readonly<ILinkButtonProps>) => {
    return (<>
        <NavLink
            to={to}
            className={({ isActive }) =>
                `flex items-center px-4 py-3 gap-3 text-sm font-bold rounded-xl transition-all duration-200 scale-98 hover:scale-100
                    ${isActive
                    ? "text-primary bg-white scale-100  shadow-sm font-extrabold"
                    : "text-neutral-500 hover:text-primary hover:bg-gray-100"
                } ${className}`
            }
        >
            {iconName && <Icon iconName={iconName} className="text-xl!" />}

            {title}
        </NavLink>
    </>)
}
export const PublicNavLinkBtn = ({ to, title, iconName, className }: Readonly<ILinkButtonProps>) => {
    return (<>
        <NavLink
            to={to}
            className={({ isActive }) =>
                `pb-1 text-stone-600 font-semibold hover:text-primary transition-colors
                    ${isActive
                    ? "text-primary border-b-2 border-accent-gold font-semibold"
                    : "text-neutral-500 hover:text-primary hover:bg-gray-100"
                } ${className}`
            }
        >
            {iconName && <Icon iconName={iconName} className="text-xl!" />}

            {title}
        </NavLink>
    </>)
}