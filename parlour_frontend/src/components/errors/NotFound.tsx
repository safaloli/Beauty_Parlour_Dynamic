export default function NotFound({ isAdmin }: Readonly<{ isAdmin?: boolean }>) {
    return (
        <>
            <div className="w-full flex flex-col items-center md:col-span-7 text-left md:pl-10">
                <div className="inline-block px-4 py-1 rounded-full bg-primary-container/30 text-primary font-label text-[0.7rem] uppercase tracking-[0.2em] mb-6">
                    Lost in Beauty
                </div>
                <h1 className="text-7xl md:text-8xl font-bold font-headline text-primary mb-2 tracking-tighter">404</h1>
                <h2 className="text-2xl md:text-3xl font-semibold font-headline text-on-surface mb-6">Page Not Found</h2>
                <p className="text-primary/80 text-sm leading-relaxed max-w-md mb-10 font-body">
                    The page you are looking for does not exist or has been moved. Take a breath, and let's find your way back to tranquility.
                </p>
                {isAdmin &&
                    <div className="flex flex-wrap gap-4">
                        <a className="px-8 py-4 bg-primary text-surface rounded-xl font-semibold text-sm hover:opacity-90 transition-all flex items-center gap-2 shadow-lg shadow-primary/10 active:scale-95" href="/">
                            <span className="material-symbols-outlined text-sm" data-icon="home">home</span>
                            Go to Home
                        </a>
                        <a className="px-8 py-4 bg-surface-container-lowest text-primary border border-primary-container/50 rounded-xl font-semibold text-sm hover:bg-primary-container/10 transition-all flex items-center gap-2 active:scale-95" href="/admin/dashboard">
                            <span className="material-symbols-outlined text-sm" data-icon="dashboard">dashboard</span>
                            Go to Dashboard
                        </a>
                    </div>
                }
                <div className="mt-8">
                    <a className="text-sm font-semibold text-primary/70 hover:text-primary flex items-center gap-2 transition-colors" href="/support">
                        Need help? Contact Support
                        <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
                    </a>
                </div>
            </div>
        </>
    )
}