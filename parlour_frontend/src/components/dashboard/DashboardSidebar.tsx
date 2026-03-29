import { AdminNavLinkBtn } from "../ui/Button";

export default function DashboardSidebar() {
    return (<>
        <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-low flex flex-col p-6 z-50">
            <div className="mb-10">
                <h1 className="text-xl font-bold text-primary tracking-tight">New Jashmine</h1>
                <p className="text-xs font-medium text-neutral-500 uppercase tracking-widest mt-1">Beauty &amp; Training</p>
            </div>
            <nav className="flex-1 space-y-1.5 overflow-y-auto pr-2 custom-scrollbar">
                {/* Dashboard */}
                <AdminNavLinkBtn
                    title="Dashboard"
                    to="dashboard"
                    iconName="dashboard"
                />

                {/* Gallery   */}
                <AdminNavLinkBtn
                    title="Gallery"
                    to="gallery"
                    iconName="collections"
                />

                {/* Offers  */}
                <AdminNavLinkBtn
                    title="Offers"
                    to="offers"
                    iconName="local_offer"
                />

                {/* Services  */}
                <AdminNavLinkBtn
                    title="Services"
                    to="services"
                    iconName="content_cut"
                />

                {/* Bridal  */}
                <AdminNavLinkBtn
                    title="Bridal Packages"
                    to="bridal-packages"
                    iconName="auto_awesome"
                />

                {/* Training  */}
                <AdminNavLinkBtn
                    title="Training"
                    to="training"
                    iconName="school"
                />

                {/* Pricing  */}
                <AdminNavLinkBtn
                    title="Pricing"
                    to="pricing"
                    iconName="payments"
                />

                {/* Bookings  */}
                <AdminNavLinkBtn
                    title="Bookings"
                    to="bookings"
                    iconName="calendar_month"
                />

                {/* Reviews  */}
                <AdminNavLinkBtn
                    title="Reviews"
                    to="reviews"
                    iconName="star"
                />

                {/* Messages  */}
                <AdminNavLinkBtn
                    title="Messages"
                    to="messages"
                    iconName="mail"
                />

                {/* Settings  */}
                <AdminNavLinkBtn
                    title="Settings"
                    to="settings"
                    iconName="settings"
                />
            </nav>
            <div className="mt-8 pt-6 border-t border-gray-100">
                <button className="w-full bg-primary text-on-primary py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                    Book Appointment
                </button>
            </div>
        </aside>
    </>)
}