import { LinkButton } from "../ui/Button";

export default function DashboardFooter() {
    return (<>
        <footer className="h-20 flex items-center justify-between px-10 ml-64 border-t border-zinc-100 bg-white">
            <p className="text-xs text-zinc-400 font-medium tracking-wide">&copy; {new Date().getFullYear()} New Jashmine Beauty Parlour &amp; Training Center. All rights reserved.</p>
            <div className="flex gap-8">
                <LinkButton
                    to="privacy-policy"
                    title="Privacy Policy"
                    className="text-zinc-400 text-xs hover:text-primary"
                />
                <LinkButton
                    to="audit-logs"
                    title="Audit Logs"
                    className="text-zinc-400 text-xs hover:text-primary"
                />
            </div>
        </footer>
    </>)
}