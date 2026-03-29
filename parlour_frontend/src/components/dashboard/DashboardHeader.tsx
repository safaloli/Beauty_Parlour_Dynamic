import { Icon, IconButton } from "../ui/Button";

export default function DashboardHeader() {
    return (<>
        <header className="sticky top-0 h-16 px-8 flex justify-between items-center bg-white/80 backdrop-blur-md z-40 shadow-sm shadow-primary/5">
            <div className="flex items-center gap-8">
                <h2 className="text-xl font-bold text-primary tracking-tight">Reviews Management</h2>
                <div className="flex gap-6">
                    <span className="text-on-surface font-semibold border-b-2 border-primary text-sm cursor-pointer pb-1">Visual Feed</span>
                    <span className="text-on-surface/80 hover:text-on-surface text-sm cursor-pointer pb-1 transition-colors">List View</span>
                </div>
            </div>
            <div className="flex items-center gap-6">
                <div className="relative hidden lg:block">
                    <input className="pr-10 pl-4 py-1.5 bg-surface-container-low border-none rounded-full text-sm w-58 focus:ring-1 focus:ring-primary/30 transition-all" placeholder="Search data..." type="text" />
                    <Icon
                        iconName="search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-lg! text-neutral-500"
                    />

                </div>
                <div className="flex items-center gap-4">
                    <IconButton
                        iconName="notifications"
                        className="cursor-pointer"
                    />
                    <IconButton
                        iconName="help_outline"
                        className="cursor-pointer"
                    />
                    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary-container">
                        <img alt="Manager Portrait" className="w-full h-full object-cover" data-alt="Close-up professional portrait of a woman manager with a friendly expression in a modern sunlit office setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1IejbixoA5g2ujXZ_KCm_FOkc_Sv8bpZmaQome13B0XHoiM83Gv8kpV_aFsHzv1e3novse15ExOcemX6hxnO5hbabqZx_qm0rtIGAzRasdIKqpQVX9twwy_QYrGN9j7V7K_LOXkQ5WxfVcTdaPb_uXRtmiZH2pgYSCuGkROLruJoww5iZS_QYctn4A0zhcoGNIlROW5ARhI-I6gRPSzqPYlwrGWUx51plRjniOeu8Ltmn6ulGDAm2wvMZQYPFzeKHPd79O3ZlL8Q" />
                    </div>
                </div>
            </div>
        </header>
    </>)
}