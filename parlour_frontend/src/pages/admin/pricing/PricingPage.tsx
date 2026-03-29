export default function PricingPage() {
    return (<>
        {/* <!-- Filters & Actions Header --> */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
                <button className="px-6 py-2 rounded-full bg-primary text-white text-sm font-semibold shadow-md active:scale-95 transition-all">All Services</button>
                <button className="px-6 py-2 rounded-full bg-surface-container-low text-stone-600 text-sm font-semibold hover:bg-primary-container/30 transition-all">Bridal</button>
                <button className="px-6 py-2 rounded-full bg-surface-container-low text-stone-600 text-sm font-semibold hover:bg-primary-container/30 transition-all">Hair</button>
                <button className="px-6 py-2 rounded-full bg-surface-container-low text-stone-600 text-sm font-semibold hover:bg-primary-container/30 transition-all">Beauty</button>
                <button className="px-6 py-2 rounded-full bg-surface-container-low text-stone-600 text-sm font-semibold hover:bg-primary-container/30 transition-all">Training</button>
            </div>
            <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-lowest text-stone-600 rounded-xl font-semibold text-sm border-2 border-stone-100 hover:border-primary-container transition-all">
                    <span className="material-symbols-outlined text-[20px]" data-icon="filter_list">filter_list</span>
                    More Filters
                </button>
                <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl font-bold text-sm shadow-xl shadow-primary/10 hover:shadow-primary/20 hover:-translate-y-0.5 transition-all">
                    <span className="material-symbols-outlined text-[20px]" data-icon="add_circle">add_circle</span>
                    Add Service Price
                </button>
            </div>
        </div>
        {/* <!-- High-Density Table Container --> */}
        <div className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-surface-container-low text-stone-500">
                            <th className="py-4 px-6 font-semibold text-xs uppercase tracking-wider w-10">
                                <input className="rounded border-stone-300 text-primary focus:ring-primary w-4 h-4" type="checkbox" />
                            </th>
                            <th className="py-4 px-6 font-semibold text-xs uppercase tracking-wider">Service Name</th>
                            <th className="py-4 px-6 font-semibold text-xs uppercase tracking-wider">Category</th>
                            <th className="py-4 px-6 font-semibold text-xs uppercase tracking-wider">SKU / ID</th>
                            <th className="py-4 px-6 font-semibold text-xs uppercase tracking-wider">Base Price</th>
                            <th className="py-4 px-6 font-semibold text-xs uppercase tracking-wider">Status</th>
                            <th className="py-4 px-6 font-semibold text-xs uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {/* <!-- Table Row 1 --> */}
                        <tr className="hover:bg-surface-container-low/50 transition-colors group">
                            <td className="py-3 px-6">
                                <input className="rounded border-stone-300 text-primary focus:ring-primary w-4 h-4" type="checkbox" />
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-primary-container/30 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="spa">spa</span>
                                    </div>
                                    <span className="font-bold text-stone-800 text-sm">Signature Glow Facial</span>
                                </div>
                            </td>
                            <td className="py-3 px-6">
                                <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full">Beauty</span>
                            </td>
                            <td className="py-3 px-6 text-stone-500 text-xs font-mono">FAC-092-G</td>
                            <td className="py-3 px-6">
                                <span className="font-bold text-primary text-sm">$120.00</span>
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Active
                                </div>
                            </td>
                            <td className="py-3 px-6 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 rounded-lg hover:bg-primary-container text-primary transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
                                    </button>
                                    <button className="p-1.5 rounded-lg hover:bg-error-container text-error transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="delete">delete</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        {/* <!-- Table Row 2 --> */}
                        <tr className="hover:bg-surface-container-low/50 transition-colors group">
                            <td className="py-3 px-6">
                                <input className="rounded border-stone-300 text-primary focus:ring-primary w-4 h-4" type="checkbox" />
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-secondary-container/20 flex items-center justify-center text-secondary">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="favorite">favorite</span>
                                    </div>
                                    <span className="font-bold text-stone-800 text-sm">Royal Bridal Package</span>
                                </div>
                            </td>
                            <td className="py-3 px-6">
                                <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full">Bridal</span>
                            </td>
                            <td className="py-3 px-6 text-stone-500 text-xs font-mono">BRD-VIP-01</td>
                            <td className="py-3 px-6">
                                <span className="font-bold text-primary text-sm">$850.00</span>
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Active
                                </div>
                            </td>
                            <td className="py-3 px-6 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 rounded-lg hover:bg-primary-container text-primary transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
                                    </button>
                                    <button className="p-1.5 rounded-lg hover:bg-error-container text-error transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="delete">delete</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        {/* <!-- Table Row 3 --> */}
                        <tr className="hover:bg-surface-container-low/50 transition-colors group">
                            <td className="py-3 px-6">
                                <input className="rounded border-stone-300 text-primary focus:ring-primary w-4 h-4" type="checkbox" />
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-stone-100 flex items-center justify-center text-stone-500">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="content_cut">content_cut</span>
                                    </div>
                                    <span className="font-bold text-stone-800 text-sm">Advanced Balayage Workshop</span>
                                </div>
                            </td>
                            <td className="py-3 px-6">
                                <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full">Training</span>
                            </td>
                            <td className="py-3 px-6 text-stone-500 text-xs font-mono">TRN-HAIR-44</td>
                            <td className="py-3 px-6">
                                <span className="font-bold text-primary text-sm">$1,200.00</span>
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-1.5 text-amber-600 text-xs font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                    Waitlist Only
                                </div>
                            </td>
                            <td className="py-3 px-6 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 rounded-lg hover:bg-primary-container text-primary transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
                                    </button>
                                    <button className="p-1.5 rounded-lg hover:bg-error-container text-error transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="delete">delete</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        {/* <!-- Table Row 4 --> */}
                        <tr className="hover:bg-surface-container-low/50 transition-colors group">
                            <td className="py-3 px-6">
                                <input className="rounded border-stone-300 text-primary focus:ring-primary w-4 h-4" type="checkbox" />
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-primary-container/30 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="content_cut">content_cut</span>
                                    </div>
                                    <span className="font-bold text-stone-800 text-sm">Artisan Hair Sculpting</span>
                                </div>
                            </td>
                            <td className="py-3 px-6">
                                <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full">Hair</span>
                            </td>
                            <td className="py-3 px-6 text-stone-500 text-xs font-mono">HR-CUT-005</td>
                            <td className="py-3 px-6">
                                <span className="font-bold text-primary text-sm">$95.00</span>
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Active
                                </div>
                            </td>
                            <td className="py-3 px-6 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 rounded-lg hover:bg-primary-container text-primary transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
                                    </button>
                                    <button className="p-1.5 rounded-lg hover:bg-error-container text-error transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="delete">delete</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        {/* <!-- Table Row 5 --> */}
                        <tr className="hover:bg-surface-container-low/50 transition-colors group">
                            <td className="py-3 px-6">
                                <input className="rounded border-stone-300 text-primary focus:ring-primary w-4 h-4" type="checkbox" />
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-primary-container/30 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="face_retouching_natural">face_retouching_natural</span>
                                    </div>
                                    <span className="font-bold text-stone-800 text-sm">Mineral Mud Mask Therapy</span>
                                </div>
                            </td>
                            <td className="py-3 px-6">
                                <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full">Beauty</span>
                            </td>
                            <td className="py-3 px-6 text-stone-500 text-xs font-mono">FAC-MASK-22</td>
                            <td className="py-3 px-6">
                                <span className="font-bold text-primary text-sm">$75.00</span>
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-1.5 text-stone-400 text-xs font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-stone-300"></span>
                                    Inactive
                                </div>
                            </td>
                            <td className="py-3 px-6 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 rounded-lg hover:bg-primary-container text-primary transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
                                    </button>
                                    <button className="p-1.5 rounded-lg hover:bg-error-container text-error transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="delete">delete</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        {/* <!-- Table Row 6 --> */}
                        <tr className="hover:bg-surface-container-low/50 transition-colors group">
                            <td className="py-3 px-6">
                                <input className="rounded border-stone-300 text-primary focus:ring-primary w-4 h-4" type="checkbox" />
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-secondary-container/20 flex items-center justify-center text-secondary">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="brushes">brush</span>
                                    </div>
                                    <span className="font-bold text-stone-800 text-sm">Editorial Makeup (Half Day)</span>
                                </div>
                            </td>
                            <td className="py-3 px-6">
                                <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full">Beauty</span>
                            </td>
                            <td className="py-3 px-6 text-stone-500 text-xs font-mono">MKU-ED-09</td>
                            <td className="py-3 px-6">
                                <span className="font-bold text-primary text-sm">$325.00</span>
                            </td>
                            <td className="py-3 px-6">
                                <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Active
                                </div>
                            </td>
                            <td className="py-3 px-6 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 rounded-lg hover:bg-primary-container text-primary transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
                                    </button>
                                    <button className="p-1.5 rounded-lg hover:bg-error-container text-error transition-colors">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="delete">delete</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            {/* <!-- Pagination Footer --> */}
            <div className="bg-surface-container-low px-6 py-4 flex items-center justify-between border-t border-stone-100">
                <div className="text-xs font-semibold text-stone-500 uppercase tracking-widest">
                    Showing 1 - 6 of 124 services
                </div>
                <div className="flex items-center gap-1">
                    <button className="p-2 rounded-lg hover:bg-white text-stone-400 disabled:opacity-30" disabled="">
                        <span className="material-symbols-outlined text-[20px]" data-icon="chevron_left">chevron_left</span>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white text-xs font-bold">1</button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-stone-600 text-xs font-bold">2</button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-stone-600 text-xs font-bold">3</button>
                    <span className="px-1 text-stone-400">...</span>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-stone-600 text-xs font-bold">21</button>
                    <button className="p-2 rounded-lg hover:bg-white text-stone-400">
                        <span className="material-symbols-outlined text-[20px]" data-icon="chevron_right">chevron_right</span>
                    </button>
                </div>
            </div>
        </div>
        {/* <!-- Dashboard Stats Summary (Bento-style snippet) --> */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-primary-container p-8 rounded-lg relative overflow-hidden group">
                <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[120px] text-white/20 group-hover:scale-110 transition-transform duration-500" data-icon="trending_up">trending_up</span>
                <p className="text-[0.7rem] font-bold text-on-primary-container uppercase tracking-widest mb-1">Average Service Price</p>
                <h3 className="text-4xl font-bold text-[#6f5957]">$245.50</h3>
                <p className="text-xs text-on-primary-container/60 mt-4">+12% from last quarter</p>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border-2 border-primary-container/20">
                <p className="text-[0.7rem] font-bold text-stone-400 uppercase tracking-widest mb-1">Total Active SKUs</p>
                <h3 className="text-4xl font-bold text-on-surface">118</h3>
                <div className="flex gap-2 mt-4">
                    <span className="text-[0.65rem] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full font-bold">94% Capacity</span>
                </div>
            </div>
            <div className="bg-secondary-fixed p-8 rounded-lg relative overflow-hidden group">
                <span className="material-symbols-outlined absolute -right-2 -top-2 text-[80px] text-on-secondary-fixed/5 rotate-12" data-icon="star">star</span>
                <p className="text-[0.7rem] font-bold text-on-secondary-fixed uppercase tracking-widest mb-1">Most Popular Category</p>
                <h3 className="text-3xl font-extrabold text-on-secondary-fixed">Bridal Packages</h3>
                <p className="text-xs text-on-secondary-fixed/60 mt-4">Generating 45% of total revenue</p>
            </div>
        </div>
    </>)
}