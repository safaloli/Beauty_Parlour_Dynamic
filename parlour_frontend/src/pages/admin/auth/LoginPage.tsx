import LoginForm from "../../../components/auth/LoginForm";
import { Icon } from "../../../components/ui/Button";



export default function LoginPage() {


    return (<>
        <div className="w-full z-10 max-w-120">
            {/* <!-- Brand Logo Area --> */}
            <div className="text-center font-headline mb-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-surface-container-lowest rounded-xl shadow-sm mb-6">
                    <Icon iconName="auto_awesome" className="scale-130 text-primary" />
                </div>
                <div>
                    <h1 className="text-2xl font-extrabold text-on-surface tracking-tight mb-1">New Jashmine</h1>
                    <p className="text-on-surface-variant font-medium tracking-wide text-sm">Beauty &amp; Training Admin Panel</p>
                </div>
            </div>

            {/* <!-- Login Card --> */}
            <div className="font-body surface-container-lowest glass-panel rounded-lg shadow-2xl p-8 md:p-10 border border-white/50">
                <LoginForm />

                {/* <!-- Bottom Navigation/Links --> */}
                <div className="mt-10 pt-8 border-t border-outline-variant/10 text-center">
                    <p className="text-sm text-on-surface-variant font-medium">
                        New staff member?
                        <a className="text-primary font-bold hover:underline" href="#">Request access</a>
                    </p>
                </div>
            </div>
        </div>
    </>)
}