import { Outlet } from "react-router";
import DashboardFooter from "../../../components/dashboard/DashboardFooter";
import DashboardHeader from "../../../components/dashboard/DashboardHeader";
import DashboardSidebar from "../../../components/dashboard/DashboardSidebar";

export default function UserLayout() {
    return (
        <>
            <div className="flex flex-col relative min-h-screen bg-surface font-body text-on-surface dark:bg-on-surface dark:text-surface">
                {/* Sidebar  */}
                <DashboardSidebar />

                {/* Content  */}
                <main className="ml-64 min-h-screen">
                    {/* Header  */}
                    <DashboardHeader />

                    <div className="px-8 py-10 bg-[#fcfcfc]">
                        <Outlet />
                    </div>

                </main>

                {/* Footer  */}
                <DashboardFooter />

            </div>
        </>
    )
}