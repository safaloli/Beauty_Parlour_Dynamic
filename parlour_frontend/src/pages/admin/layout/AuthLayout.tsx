import { Outlet } from "react-router";

export default function AuthLayout() {
    return (<>
        <div className="min-h-screen">
            <main className="flex grow items-center justify-center px-6 py-12 lg:py-24 relative overflow-hidden">
                {/* <!-- Background Decor --> */}
                <div className="absolute inset-0 z-0 bg-subtle-glow opacity-40"></div>
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-container rounded-full blur-3xl opacity-30"></div>
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary-fixed rounded-full blur-3xl opacity-20"></div>

                <Outlet />

            </main>
            {/* <!-- Footer Component Mapping --> */}
            <footer className="flex flex-col md:flex-row justify-between items-center px-10 py-6 w-full mt-auto bg-surface dark:bg-slate-900 border-t-0 font-body text-sm font-medium text-primary dark:text-primary-container">
                <div className="mb-4 md:mb-0">
                    <span className="text-lg font-bold text-primary">New Jashmine</span>
                    <p className="mt-1 opacity-70">© 2024 New Jashmine Beauty &amp; Training. All rights reserved.</p>
                </div>
                <div className="flex gap-8">
                    <a className="text-on-surface/50 hover:text-primary transition-opacity duration-300" href="#">Privacy Policy</a>
                    <a className="text-on-surface/50 hover:text-primary transition-opacity duration-300" href="#">Terms of Service</a>
                    <a className="text-on-surface/50 hover:text-primary transition-opacity duration-300" href="#">Contact Support</a>
                </div>
            </footer>
        </div>

    </>)
}