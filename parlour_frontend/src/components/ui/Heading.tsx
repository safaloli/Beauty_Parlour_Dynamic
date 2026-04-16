import type { ReactNode } from "react";

export interface IFormHeading {
    title: string;
    subtitle?: string;
    className?: string;
    children?: ReactNode;
}

export const FormTitle = ({ title, subtitle, className = "", children }: Readonly<IFormHeading>) => {
    return (<>
        <div className={`mb-6 ${className}`}>
            <div>
                <h3 className="font-headline font-bold text-xl text-primary flex items-center gap-2">
                    {title}
                </h3>

                {subtitle &&
                    <p className="text-sm text-on-surface-variant">{subtitle}</p>
                }
            </div>
            {children}
        </div>
    </>)
}

export const Heading = ({ title, className }: Readonly<{ title: string; className?: string; }>) => {
    return (<>
        <h3
            className={`font-headline font-bold text-xl text-on-surface-variant flex items-center gap-2 ${className}`}
        >
            {title}
        </h3>
    </>)
}

export const SubHeading = ({ title, className }: Readonly<{ title: string; className?: string }>) => {
    return (<>
        <p className={`text-sm text-muted font-label mt-1`}>{title}</p>
    </>)
}