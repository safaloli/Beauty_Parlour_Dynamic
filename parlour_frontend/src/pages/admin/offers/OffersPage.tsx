export default function OffersPage() {
    return (<>
        <div className="flex-1">
            {/* <!-- Header Section --> */}
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/60 mb-1 block">Inventory Management</span>
                    <h2 className="text-4xl font-extrabold text-[#271816] tracking-tight">Active Offers</h2>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 bg-secondary-fixed text-on-secondary-fixed rounded-xl text-sm font-bold shadow-sm hover:brightness-105 transition-all">
                        <span className="material-symbols-outlined text-[20px]" data-icon="add">add</span>
                        Create New Offer
                    </button>
                </div>
            </div>
            {/* <!-- Advanced Filtering Bar --> */}
            <div className="bg-white rounded-2xl p-6 mb-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ghost-border">
                <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    <div className="md:col-span-1 lg:col-span-2 relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" data-icon="search">search</span>
                        <input className="w-full bg-surface-container-low border-none rounded-xl pl-10 py-2.5 text-sm focus:ring-2 focus:ring-primary/20" placeholder="Search by offer title..." type="text" />
                    </div>
                    <div>
                        <select className="w-full bg-surface-container-low border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 text-stone-600 font-medium">
                            <option value="">All Statuses</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="expiring">Expiring Soon</option>
                        </select>
                    </div>
                    <div>
                        <select className="w-full bg-surface-container-low border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 text-stone-600 font-medium">
                            <option value="">All Categories</option>
                            <option value="skincare">Skincare</option>
                            <option value="cosmetics">Cosmetics</option>
                            <option value="wellness">Wellness</option>
                            <option value="hair">Hair Care</option>
                            <option value="nail">Nail Care</option>
                        </select>
                    </div>
                    <div>
                        <select className="w-full bg-surface-container-low border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 text-stone-600 font-medium">
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="expiring">Expiring Soon</option>
                        </select>
                    </div>
                </div>
            </div>
            {/* <!-- Table Container --> */}
            <div className="bg-surface-container-lowest rounded-2xl shadow-[0_15px_50px_rgba(111,89,87,0.06)] overflow-hidden ghost-border">
                {/* <!-- Multi-select Action Bar --> */}
                <div className="px-8 py-4 bg-[#fdfdfd] flex items-center justify-between border-b border-stone-100">
                    <div className="flex items-center gap-5">
                        <div className="flex items-center gap-3">
                            <input className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20" type="checkbox" />
                            <p className="text-sm font-semibold text-on-surface">
                                <span className="text-primary">12</span> offers selected
                            </p>
                        </div>
                        <div className="h-5 w-px bg-stone-200"></div>
                        <div className="flex items-center gap-1">
                            <button className="px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50 rounded-lg transition-colors flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg" data-icon="delete">delete</span>
                                Delete
                            </button>
                            <button className="px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50 rounded-lg transition-colors flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg" data-icon="archive">archive</span>
                                Archive
                            </button>
                            <button className="px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50 rounded-lg transition-colors flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg" data-icon="download">download</span>
                                Export
                            </button>
                        </div>
                    </div>
                    <div className="text-xs text-stone-400 font-bold uppercase tracking-widest">Page 1 of 6</div>
                </div>
                {/* <!-- Data Table --> */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-surface-container-low text-on-surface-variant">
                                <th className="px-8 py-5 text-xs font-black uppercase tracking-widest">Offer Details</th>
                                <th className="px-4 py-5 text-xs font-black uppercase tracking-widest">Category</th>
                                <th className="px-4 py-5 text-xs font-black uppercase tracking-widest">Type</th>
                                <th className="px-4 py-5 text-xs font-black uppercase tracking-widest">Duration</th>
                                <th className="px-4 py-5 text-xs font-black uppercase tracking-widest">Status</th>
                                <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-50">
                            {/* <!-- Row 1: Active --> */}
                            <tr className="zebra-stripe hover:bg-[#fcf8f7] transition-all duration-200 group">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0 shadow-sm border border-stone-200/30">
                                            <img alt="Product image" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArIJQ2VJBpffw-o_eCOdVIB6yOSGkR9Onu8vq52B-DS-3CL0fcZOcJU_Cy5gEzrhbg_CGfJhqpWzLqLQwiN-KzBC45J7ijcrfj8Xi8MyPDhr_sI36OUo-b03N5VvJLJ7TObgfcr5OZU-39UVJHsoOStcbzlPTpJlkwqv6ZPzjmu6_m4j5w43OT0-OhZemkHdc6W9QAH_1WswwFIHYfncVkGKSZ7OUFcp7qhwyn9MfS1yZocRdNJM-j_L_XvLKSNonjIvflYKP-7kI" />
                                        </div>
                                        <div>
                                            <p className="text-[15px] font-bold text-[#271816] leading-tight">Summer Glow Facial Bundle</p>
                                            <p className="text-xs text-stone-400 font-medium">OFF-8821 • Skincare Premium</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-6">
                                    <span className="px-3 py-1 bg-stone-100 text-stone-600 rounded-lg text-[11px] font-bold uppercase tracking-tight">Skincare</span>
                                </td>
                                <td className="px-4 py-6">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-lg" data-icon="percent">percent</span>
                                        <span className="text-sm font-semibold text-on-surface">25% Discount</span>
                                    </div>
                                </td>
                                <td className="px-4 py-6">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-stone-700">Jun 01 - Aug 31</span>
                                        <span className="text-[10px] text-stone-400 font-medium uppercase">2024 Cycle</span>
                                    </div>
                                </td>
                                <td className="px-4 py-6">
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                        <span className="text-[11px] font-black uppercase tracking-wider">Active</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button className="p-2 text-stone-400 hover:text-primary hover:bg-primary/5 rounded-full transition-all">
                                        <span className="material-symbols-outlined" data-icon="more_vert">more_vert</span>
                                    </button>
                                </td>
                            </tr>
                            {/* <!-- Row 2: Inactive --> */}
                            <tr className="zebra-stripe hover:bg-[#fcf8f7] transition-all duration-200 group">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0 shadow-sm border border-stone-200/30">
                                            <img alt="Product image" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7ZJz1gCT4-MaIO_VuCUtGpiISqj-v53hX44S-3WIUmQAe_MQ7qP1G-gzQG-El-AERxJKrWRgeNbRYynYWl96jIpDITBQ9uZMNGOUeRB-veo5n7Cg81fNK06hYu2ldRiWVhVi0FgXT7Jr1PowH0hpSTLpo67nVkRTGVEqgnN8pdReyB_G7p_2zBxj9deXtwPdzOPyweqpNW6gHSIUzwCQZFgg-awjFr8CKsyzdJ-iW4HVlYncJZKuUhW7bKcPvq8txw0N4lgoCw8E" />
                                        </div>
                                        <div>
                                            <p className="text-[15px] font-bold text-[#271816] leading-tight">Bridal Makeup Package</p>
                                            <p className="text-xs text-stone-400 font-medium">OFF-9120 • Deluxe Wedding</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-6">
                                    <span className="px-3 py-1 bg-stone-100 text-stone-600 rounded-lg text-[11px] font-bold uppercase tracking-tight">Cosmetics</span>
                                </td>
                                <td className="px-4 py-6">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-lg" data-icon="payments">payments</span>
                                        <span className="text-sm font-semibold text-on-surface">$50.00 Fixed</span>
                                    </div>
                                </td>
                                <td className="px-4 py-6">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-stone-700">May 15 - Jun 30</span>
                                        <span className="text-[10px] text-stone-400 font-medium uppercase">Closed</span>
                                    </div>
                                </td>
                                <td className="px-4 py-6">
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 text-stone-500">
                                        <span className="w-1.5 h-1.5 rounded-full bg-stone-400"></span>
                                        <span className="text-[11px] font-black uppercase tracking-wider">Inactive</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button className="p-2 text-stone-400 hover:text-primary hover:bg-primary/5 rounded-full transition-all">
                                        <span className="material-symbols-outlined" data-icon="more_vert">more_vert</span>
                                    </button>
                                </td>
                            </tr>
                            {/* <!-- Row 3: Expiring --> */}
                            <tr className="zebra-stripe hover:bg-[#fcf8f7] transition-all duration-200 group">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0 shadow-sm border border-stone-200/30">
                                            <img alt="Product image" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQXfJK5HGOwc2or5XvpcVYpaxvWIZEmCSnOs5bsg_D7AuqTbTyiFZigr_D9JDGtmsLuv9dv9bxTJAVGVafqX8OdPeaizDw8tU_Is3Y9NuE3AKcrf1HCsw71iqoETqVywF_S4uO_QIXrqlJhy1mNDoqXNmMUK3KX8KKpQT-zfHSWSchy6zw4EGP6uHQobKoHbZzUvoTQcj7m7PCGKkzo_KoNaHUHuPdwugk2jYqrx1vBykKsbqxo9b5V4366VuHPqhuMIdonBRkOYQ" />
                                        </div>
                                        <div>
                                            <p className="text-[15px] font-bold text-[#271816] leading-tight">Aromatherapy Weekend</p>
                                            <p className="text-xs text-stone-400 font-medium">OFF-7456 • Wellness Retreat</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-6">
                                    <span className="px-3 py-1 bg-stone-100 text-stone-600 rounded-lg text-[11px] font-bold uppercase tracking-tight">Wellness</span>
                                </td>
                                <td className="px-4 py-6">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-lg" data-icon="percent">percent</span>
                                        <span className="text-sm font-semibold text-on-surface">15% Discount</span>
                                    </div>
                                </td>
                                <td className="px-4 py-6">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-stone-700">Jul 10 - Jul 12</span>
                                        <span className="text-[10px] text-red-400 font-bold uppercase tracking-tighter">Ends Tomorrow</span>
                                    </div>
                                </td>
                                <td className="px-4 py-6">
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
                                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                        <span className="text-[11px] font-black uppercase tracking-wider">Expiring</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button className="p-2 text-stone-400 hover:text-primary hover:bg-primary/5 rounded-full transition-all">
                                        <span className="material-symbols-outlined" data-icon="more_vert">more_vert</span>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                {/* <!-- Pagination Footer --> */}
                <div className="px-8 py-6 bg-white flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-100">
                    <div className="flex items-center gap-4 order-2 sm:order-1">
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Show</span>
                            <select className="bg-transparent border-none text-sm font-bold text-primary focus:ring-0 cursor-pointer">
                                <option>10 rows</option>
                                <option selected>25 rows</option>
                                <option>50 rows</option>
                            </select>
                        </div>
                        <div className="h-4 w-px bg-stone-200"></div>
                        <p className="text-xs text-stone-400 font-medium tracking-tight">Showing <span className="text-stone-700 font-bold">1-25</span> of 142</p>
                    </div>
                    <div className="flex items-center gap-2 order-1 sm:order-2">
                        <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-stone-100 text-stone-400 hover:bg-stone-50 hover:text-primary transition-all disabled:opacity-30 disabled:hover:bg-transparent" disabled>
                            <span className="material-symbols-outlined text-[20px]" data-icon="chevron_left">chevron_left</span>
                        </button>
                        <div className="flex items-center gap-1">
                            <button className="w-9 h-9 rounded-lg bg-primary text-on-primary text-sm font-bold shadow-sm shadow-primary/20">1</button>
                            <button className="w-9 h-9 rounded-lg hover:bg-stone-50 text-stone-600 text-sm font-bold transition-colors">2</button>
                            <button className="w-9 h-9 rounded-lg hover:bg-stone-50 text-stone-600 text-sm font-bold transition-colors">3</button>
                            <span className="px-2 text-stone-300 font-bold">...</span>
                            <button className="w-9 h-9 rounded-lg hover:bg-stone-50 text-stone-600 text-sm font-bold transition-colors">6</button>
                        </div>
                        <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-stone-100 text-stone-400 hover:bg-stone-50 hover:text-primary transition-all">
                            <span className="material-symbols-outlined text-[20px]" data-icon="chevron_right">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>
            {/* <!-- Contextual Insight Cards --> */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-7 rounded-2xl shadow-sm border border-primary/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110 duration-500"></div>
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xs font-black uppercase tracking-widest text-primary/70">Top Performing</h4>
                        <span className="material-symbols-outlined text-primary" data-icon="trending_up">trending_up</span>
                    </div>
                    <p className="text-3xl font-extrabold text-[#271816] mb-1 tracking-tight">Summer Glow</p>
                    <p className="text-sm text-stone-500 font-semibold">+142% conversion growth</p>
                </div>
                <div className="bg-white p-7 rounded-2xl shadow-sm border border-stone-100 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-stone-50 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110 duration-500"></div>
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xs font-black uppercase tracking-widest text-stone-400">Expiring Soon</h4>
                        <span className="material-symbols-outlined text-stone-400" data-icon="schedule">schedule</span>
                    </div>
                    <p className="text-3xl font-extrabold text-[#271816] mb-1 tracking-tight">4 Offers</p>
                    <p className="text-sm text-stone-500 font-semibold italic">Requires manual extension</p>
                </div>
                <div className="bg-white p-7 rounded-2xl shadow-sm border border-secondary/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110 duration-500"></div>
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xs font-black uppercase tracking-widest text-secondary/70">Revenue Lift</h4>
                        <span className="material-symbols-outlined text-secondary" data-icon="account_balance_wallet">account_balance_wallet</span>
                    </div>
                    <p className="text-3xl font-extrabold text-[#271816] mb-1 tracking-tight">$12,400.00</p>
                    <p className="text-sm text-stone-500 font-semibold">Attributed to promotions</p>
                </div>
            </div>
        </div>
    </>)
}