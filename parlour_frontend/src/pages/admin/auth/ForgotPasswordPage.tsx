import ForgotPasswordForm from "../../../components/auth/ForgotPasswordForm";
import { Icon } from "../../../components/ui/Button";

export default function ForgotPasswordPage() {
    return (<>
        <div className="w-full max-w-120 z-10">
            {/* <!-- Brand Anchor --> */}
            <div className="flex flex-col items-center mb-10">
                <div className="w-16 h-16 bg-primary-container text-primary rounded-xl flex items-center justify-center mb-6 shadow-sm">
                    <Icon iconName="auto_awesome" className="scale-130" />
                </div>

                <h1 className="font-headline font-bold text-3xl tracking-tight text-on-surface mb-2 text-center">Forgot Password?</h1>
                <p className="font-body text-on-surface-variant text-center px-4">No worries, we'll send you reset instructions.</p>
            </div>

            {/* <!-- Recovery Card --> */}
            <div className="font-body bg-surface-container-lowest rounded-lg p-10 floating-card border border-outline-variant/10">
                <ForgotPasswordForm />
            </div>
            {/* <!-- Optional Help Context --> */}
            <div className="mt-12 text-center">
                <p className="font-body text-sm text-on-surface-variant flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[18px]" data-icon="support_agent">support_agent</span>
                    Still having trouble? <a className="text-primary font-bold hover:underline" href="#">Contact Support</a>
                </p>
            </div>
        </div>
    </>)
}