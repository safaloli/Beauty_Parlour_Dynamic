export default function AdminDashboard() {
    return (<>
        {/* <!-- Content Canvas --> */}
        <div className="space-y-10">
            {/* <!-- Page Header --> */}
            <section>
                <h3 className="text-4xl font-bold text-on-surface tracking-tight">Good Morning, Jashmine</h3>
                <p className="text-neutral-500 mt-2">Here's what's happening at the atelier today.</p>
            </section>
            {/* <!-- Metrics Bento Grid --> */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* <!-- Card 1: Total Bookings --> */}
                <div className="bg-surface-container-lowest p-8 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.06)] flex flex-col justify-between">
                    <div>
                        <span className="label-md text-neutral-500 font-semibold tracking-widest uppercase">Total Bookings</span>
                        <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-5xl font-bold text-on-surface">1,284</span>
                            <span className="text-xs font-bold text-green-600 flex items-center">+12% <span className="material-symbols-outlined text-[12px]">trending_up</span></span>
                        </div>
                    </div>
                    <div className="mt-8 flex items-center gap-3">
                        <div className="p-2 bg-primary-container rounded-full">
                            <span className="material-symbols-outlined text-primary" data-icon="event_note">event_note</span>
                        </div>
                        <span className="text-xs text-neutral-400">Past 30 days performance</span>
                    </div>
                </div>
                {/* <!-- Card 2: Active Students --> */}
                <div className="bg-surface-container-lowest p-8 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.06)] flex flex-col justify-between">
                    <div>
                        <span className="label-md text-neutral-500 font-semibold tracking-widest uppercase">Active Students</span>
                        <div className="mt-2">
                            <span className="text-5xl font-bold text-on-surface">42</span>
                        </div>
                    </div>
                    <div className="mt-8 flex -space-x-3">
                        <img alt="Student" className="w-8 h-8 rounded-full border-2 border-white object-cover" data-alt="Portrait of a young female student smiling" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_bGi69W-OxL67X2fTEpTe_4xBBSStkMSKhxEOPkpXcsY9mZdicWG_N7m2_4xomLBHf1iGIHIydHM-8w9dPpJlpgBTITZuztmauHQqVWcMU01cGs0GmfT78nt4dgx2LxYyU2DGyVH9qojjQa1vLuJv-XlSPg9T7rHbBImJLg0aKnYWvg2WeS66AV0UBsKcBFBwIUw-MFE85GezsTKoZEDMNDOdjgfKK3l5l4srBAHYwValrlqJoc6AITI00gKyLXQZCjvVknHhsAA" />
                        <img alt="Student" className="w-8 h-8 rounded-full border-2 border-white object-cover" data-alt="Portrait of a focused male student in a workshop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4l67gBBLbQt9rhh6Fni4Xajt6bFxqafhvNiV4x6aiS_o2EohZSMkjeA-i3PIlJ0tklkBmhT3d9TqNXeLWOnyiLHVAJDBGbo4n9OaG1HqN8eq5p6L0GxqjoiyrzqTaGJ6fKJjZJW1kYSxy57RZ7XtUM2tbjUcljgBUzM8e9VMyL_WHvFFYr8vk7eLFepA7C-uU8og6xjOsQ6-4Jz1Llqh4GDsZ5JRq8iLzUBZ4-92kYL930Rtiwj5msK-vsqec3AJuFCje294JgrA" />
                        <img alt="Student" className="w-8 h-8 rounded-full border-2 border-white object-cover" data-alt="Portrait of a female student looking thoughtfully at a sketchbook" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAQJSS0srXyFkqPQviUcA1reK1zCd4CVSWhBxjvjdlfNoNxcX13nsYwKTqt_U4bcnFWBWkAdlXvN1HVZyaXjB800m0fdXyi0LPJxxE_f6RAGyS6_ytViSGV-b08Qny7RbW8nhkh84vtZ-L0-1fBbSxbv8hFSZlkpgZfXVOXD04iF0plZh_gDs6g1G-sCg2-9UvT2YzWKqempOvvZcMq2BfBy1Nma4cJ0bX44sDDT46I_Hp23boGrLY3bnd5L3JK22UEsnY5ZxkN28" />
                        <div className="w-8 h-8 rounded-full border-2 border-white bg-primary-container flex items-center justify-center text-[10px] font-bold text-primary">+39</div>
                    </div>
                </div>
                {/* <!-- Card 3: New Inquiries --> */}
                <div className="bg-secondary-fixed p-8 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.06)] flex flex-col justify-between">
                    <div>
                        <span className="label-md text-on-secondary-fixed font-semibold tracking-widest uppercase">New Inquiries</span>
                        <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-5xl font-bold text-on-secondary-fixed">08</span>
                        </div>
                    </div>
                    <div className="mt-8">
                        <span className="px-3 py-1 bg-white/30 text-on-secondary-fixed text-[10px] font-bold rounded-full uppercase">Action Required</span>
                    </div>
                </div>
                {/* <!-- Card 4: Today's Appointments (Primary Container) --> */}
                <div className="bg-primary-container p-8 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.06)] flex flex-col justify-between">
                    <div>
                        <span className="label-md text-on-primary-container font-semibold tracking-widest uppercase">Today's Schedule</span>
                        <div className="mt-2">
                            <span className="text-5xl font-bold text-primary">15</span>
                        </div>
                    </div>
                    <div className="mt-8">
                        <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-primary h-full w-[60%] rounded-full"></div>
                        </div>
                        <p className="text-[10px] font-bold text-primary uppercase mt-2">60% Completed</p>
                    </div>
                </div>
            </section>
            {/* <!-- Main Layout Grid (Asymmetric) --> */}
            <div className="grid grid-cols-12 gap-8 items-start">
                {/* <!-- Left: Recent Bookings (8 Columns) --> */}
                <section className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-10 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.06)]">
                    <div className="flex justify-between items-center mb-8">
                        <h4 className="text-2xl font-bold text-on-surface">Recent Bookings</h4>
                        <button className="text-primary font-bold text-sm hover:underline underline-offset-4">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-neutral-400 text-xs font-bold uppercase tracking-widest border-b border-surface-container">
                                    <th className="pb-4 font-semibold">Client</th>
                                    <th className="pb-4 font-semibold">Service</th>
                                    <th className="pb-4 font-semibold">Date &amp; Time</th>
                                    <th className="pb-4 font-semibold">Status</th>
                                    <th className="pb-4 font-semibold">Price</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container-low">
                                {/* <!-- Row 1 --> */}
                                <tr className="group hover:bg-surface-container-low transition-colors">
                                    <td className="py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden">
                                                <img alt="Client" data-alt="Close-up portrait of a woman with elegant makeup" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVcmpIbuFTC_BSI6QDL0UE1KupG_cAJ8B-tPCwf_0K0GBodPJ_khmNu3dtUgq9chqz2orUrQEmhAGt2OoFRW6Pte2SXxMxRCxetg1hNO4A31M5IeKWT_zED3T9lDinD0rN7LbCretdUoOsqZbhvhMZv96rBQcp5YixOD9iyYQ6tjW0hHIVftgHy09n1dChWuqWzCMuz-nxb4DQmuYEMduvx2wV0o0j_5nSrEKgicYaIlLYCtuwqNZCXS1Xyfqaw23n--TFgiU_0ls" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-on-surface">Sarah Mitchell</p>
                                                <p className="text-[10px] text-neutral-500">Regular Client</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6">
                                        <span className="text-sm text-neutral-600">Bridal Makeup Trial</span>
                                    </td>
                                    <td className="py-6">
                                        <p className="text-sm text-on-surface font-medium">Oct 12, 2023</p>
                                        <p className="text-[10px] text-neutral-400">10:30 AM</p>
                                    </td>
                                    <td className="py-6">
                                        <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase tracking-tight">Confirmed</span>
                                    </td>
                                    <td className="py-6">
                                        <span className="text-sm font-bold text-on-surface">$120.00</span>
                                    </td>
                                </tr>
                                {/* <!-- Row 2 --> */}
                                <tr className="group hover:bg-surface-container-low transition-colors">
                                    <td className="py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden">
                                                <img alt="Client" data-alt="Portrait of a professional man in a casual white shirt" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDu-Km2eZhVcjmtxCqJUT_yBvF0J0pL6n-megV6sciS2ZJxgDAhiviUWr4pOdvmQqqi00pS5Uqe3JlofxKYKuTLuxs_FNZpIMuVuPf97oaSV4BOHo4c73lw6-iwcq7rPzKgs54c4wuBq5drGIaW1N0DbbSRqBJrneaJ25MbgbLdY2gJ9Fb46hq_ZBqMJMizFAeCVwEr1aLxUMsErAsmQvNYY546gYETTruZhxDmD708ZkhDwmSB7PoNh6Yt0lBKm_riTYx_k7FXvNw" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-on-surface">James Wilson</p>
                                                <p className="text-[10px] text-neutral-500">New Client</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6">
                                        <span className="text-sm text-neutral-600">Hair Styling &amp; Cut</span>
                                    </td>
                                    <td className="py-6">
                                        <p className="text-sm text-on-surface font-medium">Oct 12, 2023</p>
                                        <p className="text-[10px] text-neutral-400">01:15 PM</p>
                                    </td>
                                    <td className="py-6">
                                        <span className="px-3 py-1 bg-orange-100 text-orange-700 text-[10px] font-bold rounded-full uppercase tracking-tight">Pending</span>
                                    </td>
                                    <td className="py-6">
                                        <span className="text-sm font-bold text-on-surface">$45.00</span>
                                    </td>
                                </tr>
                                {/* <!-- Row 3 --> */}
                                <tr className="group hover:bg-surface-container-low transition-colors">
                                    <td className="py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden">
                                                <img alt="Client" data-alt="Portrait of a young woman with a vibrant smile and natural hair" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0FG8tRDjDATWrITkS3lzLFMowhiicJWEPF7TgtQ2eFQbIHRm8upY0PPionk0F3qPlqIcoSvD9G653_8YTCeYy6YkiRS2mW1XPOlSwJcfH1B8JwnaS-eDbso1vs4UqHRId6zbudywAWiVoBEoAWYSziXpxP7Mez3c7Ji16D8HYEmZZCdsp1diwgooByAJSpH0asI7kk-0LX01sOGsXZafRFIBJCAjFefpr4O8PTq8WgyPfEq3n6YaS36XMXzq0KhQm074EdQocx9A" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-on-surface">Elena Rodriguez</p>
                                                <p className="text-[10px] text-neutral-500">Member</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6">
                                        <span className="text-sm text-neutral-600">Facial Therapy</span>
                                    </td>
                                    <td className="py-6">
                                        <p className="text-sm text-on-surface font-medium">Oct 11, 2023</p>
                                        <p className="text-[10px] text-neutral-400">04:00 PM</p>
                                    </td>
                                    <td className="py-6">
                                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded-full uppercase tracking-tight">Completed</span>
                                    </td>
                                    <td className="py-6">
                                        <span className="text-sm font-bold text-on-surface">$85.00</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
                {/* <!-- Right: Reviews & Training (4 Columns) --> */}
                <div className="col-span-12 lg:col-span-4 space-y-8">
                    {/* <!-- Upcoming Training Card --> */}
                    <section className="bg-primary text-on-primary p-8 rounded-lg relative overflow-hidden shadow-[0_20px_40px_rgba(111,89,87,0.15)]">
                        {/* <!-- Abstract Background Decoration --> */}
                        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary-fixed opacity-10 rounded-full"></div>
                        <div className="relative z-10">
                            <span className="px-2 py-0.5 bg-secondary-fixed text-on-secondary-fixed text-[10px] font-extrabold rounded uppercase tracking-widest">Next Session</span>
                            <h4 className="text-2xl font-bold mt-4 leading-tight">Advanced Bridal Makeup Artistry</h4>
                            <div className="mt-6 space-y-3">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary-fixed-dim text-lg">calendar_today</span>
                                    <span className="text-sm text-primary-fixed">Sunday, Oct 15</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary-fixed-dim text-lg">group</span>
                                    <span className="text-sm text-primary-fixed">12 Registered Students</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary-fixed-dim text-lg">location_on</span>
                                    <span className="text-sm text-primary-fixed">Studio A, 2nd Floor</span>
                                </div>
                            </div>
                            <button className="w-full mt-8 py-3 bg-on-primary text-primary rounded-xl font-bold hover:bg-primary-container transition-colors">
                                View Curriculum
                            </button>
                        </div>
                    </section>
                    {/* <!-- Recent Reviews List --> */}
                    <section className="bg-surface-container-lowest p-8 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.06)]">
                        <div className="flex justify-between items-center mb-6">
                            <h4 className="text-lg font-bold text-on-surface">Recent Reviews</h4>
                            <span className="material-symbols-outlined text-neutral-300" data-icon="more_horiz">more_horiz</span>
                        </div>
                        <div className="space-y-6">
                            {/* <!-- Review 1 --> */}
                            <div className="group">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex gap-0.5">
                                        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        <span className="material-symbols-outlined text-secondary text-sm">star</span>
                                    </div>
                                    <span className="text-[10px] text-neutral-400 font-medium">2h ago</span>
                                </div>
                                <p className="text-sm text-on-surface-variant italic leading-relaxed">"The bridal trial was amazing! Jashmine really understood the look I was going for."</p>
                                <p className="text-xs font-bold text-on-surface mt-2">— Maya K.</p>
                            </div>
                            {/* <!-- Review 2 --> */}
                            <div className="group border-t border-surface-container-low pt-6">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex gap-0.5">
                                        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        <span className="material-symbols-outlined text-secondary text-sm">star</span>
                                    </div>
                                    <span className="text-[10px] text-neutral-400 font-medium">Yesterday</span>
                                </div>
                                <p className="text-sm text-on-surface-variant italic leading-relaxed">"Great training session! The practical demonstration was very helpful."</p>
                                <p className="text-xs font-bold text-on-surface mt-2">— Anita S.</p>
                            </div>
                        </div>
                        <button className="w-full mt-6 py-2 border border-outline-variant text-primary text-xs font-bold rounded-full hover:bg-surface-container-low transition-colors">
                            Manage All Reviews
                        </button>
                    </section>
                </div>
            </div>
        </div>
    </>)
}