export default function ServicesPage() {
    return (<>
        {/* <!-- Header Section --> */}
        <div className="flex justify-between items-end pb-8">
            <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Atelier Portfolio</span>
                <h1 className="text-5xl font-bold tracking-tight text-on-surface">Services Management</h1>
            </div>
            <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className="text-3xl font-bold text-primary">24</p>
                    <p className="text-[0.65rem] font-bold uppercase tracking-widest text-zinc-400">Active Services</p>
                </div>
                <div className="h-10 w-px bg-zinc-200"></div>
                <div className="text-right">
                    <p className="text-3xl font-bold text-secondary">12</p>
                    <p className="text-[0.65rem] font-bold uppercase tracking-widest text-zinc-400">VIP Treatments</p>
                </div>
            </div>
        </div>

        <div className="space-y-8">
            {/* <!-- Professional Filter Bar --> */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-zinc-100 flex flex-wrap items-center gap-4">
                <div className="relative flex-1 min-w-[240px]">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xl">search</span>
                    <input className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border-zinc-200 rounded-lg text-sm focus:ring-primary focus:border-primary transition-all" placeholder="Search service name..." type="text" />
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 px-1">Category</label>
                        <select className="bg-zinc-50 border-zinc-200 rounded-lg text-sm py-2 px-3 pr-10 focus:ring-primary focus:border-primary min-w-[160px]">
                            <option>All Categories</option>
                            <option>Hair Artistry</option>
                            <option>Skin Care</option>
                            <option>Makeup</option>
                            <option>Aromatherapy</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 px-1">Status</label>
                        <select className="bg-zinc-50 border-zinc-200 rounded-lg text-sm py-2 px-3 pr-10 focus:ring-primary focus:border-primary min-w-[140px]">
                            <option>All Statuses</option>
                            <option>Available</option>
                            <option>Premium</option>
                            <option>Inactive</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 px-1">Sort By Price</label>
                        <select className="bg-zinc-50 border-zinc-200 rounded-lg text-sm py-2 px-3 pr-10 focus:ring-primary focus:border-primary min-w-[160px]">
                            <option>Default</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                        </select>
                    </div>
                </div>
                <button className="self-end mb-1 p-2.5 bg-zinc-100 text-zinc-600 rounded-lg hover:bg-zinc-200 transition-colors">
                    <span className="material-symbols-outlined block">filter_list</span>
                </button>
            </div>
            {/* <!-- Professional Table (No-Line Principle) --> */}
            <div className="bg-white rounded-lg overflow-hidden shadow-[0_20px_40px_rgba(111,89,87,0.04)]">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-surface-container-low text-zinc-500">
                            <th className="px-8 py-6 font-semibold text-xs uppercase tracking-widest">Service</th>
                            <th className="px-8 py-6 font-semibold text-xs uppercase tracking-widest">Category</th>
                            <th className="px-8 py-6 font-semibold text-xs uppercase tracking-widest">Duration</th>
                            <th className="px-8 py-6 font-semibold text-xs uppercase tracking-widest">Price</th>
                            <th className="px-8 py-6 font-semibold text-xs uppercase tracking-widest">Status</th>
                            <th className="px-8 py-6 font-semibold text-xs uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-50">
                        {/* <!-- Service Row 1 --> */}
                        <tr className="group hover:bg-surface-container-low transition-colors">
                            <td className="px-8 py-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                                        <img alt="Balayage Signature" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="close up of silky hair with soft balayage highlights in a bright salon setting with natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoPuWTbKYFVGREXbYAXWYnvvkrZTR5sFZEoXFVBMniUGzQXuLaDmOxtMEzaJBX5X6ueInbSTPZHfgATCyoDAzqt91AzJ670qNSJHlfFN6GQUtYN4v-fzsqXaD0eSPQTl27DH2BBrxRzdfDaLHU7D_SPXfwOv_fiZZp_RVGfBlA0XyAwHKg7rF1oJAqr6jjjxyrLmDP7wwjyaGPV-rXHvJnNJEWKjSdG5YpR-8yzxMiFRcyyVlHhbT3rfiDUbnlV3Hbl1qIgwWbufE" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-on-surface">Balayage Signature</h4>
                                        <p className="text-xs text-zinc-500 mt-1 line-clamp-1">Sun-kissed hand-painted highlights tailored to your hair's movement.</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-8 py-6">
                                <span className="text-xs font-medium text-zinc-600 px-3 py-1 bg-zinc-100 rounded-full">Hair Artistry</span>
                            </td>
                            <td className="px-8 py-6 text-sm text-zinc-600 font-medium">180 min</td>
                            <td className="px-8 py-6">
                                <span className="text-sm font-bold text-primary">$285.00</span>
                            </td>
                            <td className="px-8 py-6">
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter bg-primary-container text-primary">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
                                    Available
                                </span>
                            </td>
                            <td className="px-8 py-6 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-2 rounded-full text-zinc-400 hover:text-primary hover:bg-primary-container/30 transition-all">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
                                    </button>
                                    <button className="p-2 rounded-full text-zinc-400 hover:text-error hover:bg-error-container/30 transition-all">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="delete">delete</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        {/* <!-- Service Row 2 --> */}
                        <tr className="group hover:bg-surface-container-low transition-colors">
                            <td className="px-8 py-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                                        <img alt="Radiance Facial" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="professional skincare facial treatment being applied with a soft brush, minimalist aesthetic, warm golden lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS7dPe1G2Wchiq1mykHyVUHq2IBfadAyS5Ql3Z6pDckDLNBrWlW4hj97VdXJufk6_dRKOYRqU-1gtH0CLmNNfFRTupxU6oL9dAG1x4YruJUybMP0RqyytEVab0Ct-8BSwW64sw_DeIpQi92JFanIFT-qGvj-HWRB1pT-fttwRoL6EKPWv2kl_JXJxrWVGHmH6LVGmnTQu_ktcauHbVdJ1ZFoMRg6H_WAJb5wzk484uHrAviHq9rRWv6EbywZxvbF8OG4HfarNrvHU" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-on-surface">Radiance Revival Facial</h4>
                                        <p className="text-xs text-zinc-500 mt-1 line-clamp-1">Deep cleansing and hydration using premium botanical extracts.</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-8 py-6">
                                <span className="text-xs font-medium text-zinc-600 px-3 py-1 bg-zinc-100 rounded-full">Skin Care</span>
                            </td>
                            <td className="px-8 py-6 text-sm text-zinc-600 font-medium">90 min</td>
                            <td className="px-8 py-6">
                                <span className="text-sm font-bold text-primary">$150.00</span>
                            </td>
                            <td className="px-8 py-6">
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter bg-secondary-container text-on-secondary-container">
                                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-2"></span>
                                    Premium
                                </span>
                            </td>
                            <td className="px-8 py-6 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-2 rounded-full text-zinc-400 hover:text-primary hover:bg-primary-container/30 transition-all">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
                                    </button>
                                    <button className="p-2 rounded-full text-zinc-400 hover:text-error hover:bg-error-container/30 transition-all">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="delete">delete</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        {/* <!-- Service Row 3 --> */}
                        <tr className="group hover:bg-surface-container-low transition-colors">
                            <td className="px-8 py-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                                        <img alt="Editorial Makeup" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="close up of editorial high-fashion makeup look with soft blush and gold highlights, artistic soft focus" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCXOxJBKr0VsqU8ghmmqkO5tO9DD5KRHH8oMD0GkpyYQPu0Manxj3bcg3q35vH9KwtSnRfd9A81AFJGxYzJxbXUd-1L_2bV1-DTMJb7MZTmNbARXIupOlmrxuJjzTt_Nj8PdlxT2bNLReh0mq8yYaE01MV-U0osLMKa1RxURroziC_Nja25sJGcmmGwRPro6zmWuXKps0fRz_SN8LzVQ0gg2nSKWoAbiHg_2r8mtbkVw8vIfKVY_xF-YC3XRTngBDQVRmLuo627Qo" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-on-surface">Editorial Full-Face</h4>
                                        <p className="text-xs text-zinc-500 mt-1 line-clamp-1">High-definition makeup application for events or photography.</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-8 py-6">
                                <span className="text-xs font-medium text-zinc-600 px-3 py-1 bg-zinc-100 rounded-full">Makeup</span>
                            </td>
                            <td className="px-8 py-6 text-sm text-zinc-600 font-medium">120 min</td>
                            <td className="px-8 py-6">
                                <span className="text-sm font-bold text-primary">$210.00</span>
                            </td>
                            <td className="px-8 py-6">
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter bg-primary-container text-primary">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
                                    Available
                                </span>
                            </td>
                            <td className="px-8 py-6 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-2 rounded-full text-zinc-400 hover:text-primary hover:bg-primary-container/30 transition-all">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
                                    </button>
                                    <button className="p-2 rounded-full text-zinc-400 hover:text-error hover:bg-error-container/30 transition-all">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="delete">delete</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        {/* <!-- Service Row 4 --> */}
                        <tr className="group hover:bg-surface-container-low transition-colors">
                            <td className="px-8 py-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                                        <img alt="Hot Stone Therapy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="serene spa setting with basalt hot stones and organic oils on a clean white surface with soft morning light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhv6PtAjC4T9TNVmqVNGRJj_8TRuyL5IXHRcrPohWA3wqmQfO9OgW36cSLNWkB1EICCnj91aqKKuVV2LRv6j2SEeMptmtzgVpa1shfF7hooEbHoefOEFvsYN7c576YdAD-iS9I-ULbDFU_9qkXLq8I9wsUS7lmPKHXZkEaMGgyXbk-mtBZE8wYIwzb54zETXFFZrv6AIJrv5j50wiKgS4z7M5YMpqcI1axEuhx8UFuPn3ovQP6P2UPa0qKLRF16maziZo5da_ujZs" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-on-surface">Artisan Stone Therapy</h4>
                                        <p className="text-xs text-zinc-500 mt-1 line-clamp-1">Holistic massage using warmed volcanic basalt stones.</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-8 py-6">
                                <span className="text-xs font-medium text-zinc-600 px-3 py-1 bg-zinc-100 rounded-full">Aromatherapy</span>
                            </td>
                            <td className="px-8 py-6 text-sm text-zinc-600 font-medium">90 min</td>
                            <td className="px-8 py-6">
                                <span className="text-sm font-bold text-primary">$175.00</span>
                            </td>
                            <td className="px-8 py-6">
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter bg-zinc-100 text-zinc-500">
                                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 mr-2"></span>
                                    Inactive
                                </span>
                            </td>
                            <td className="px-8 py-6 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-2 rounded-full text-zinc-400 hover:text-primary hover:bg-primary-container/30 transition-all">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
                                    </button>
                                    <button className="p-2 rounded-full text-zinc-400 hover:text-error hover:bg-error-container/30 transition-all">
                                        <span className="material-symbols-outlined text-[18px]" data-icon="delete">delete</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            {/* <!-- Footer Pagination & Info --> */}
            <div className="flex justify-between items-center px-4">
                <p className="text-xs font-medium text-zinc-500">Showing <span className="text-primary font-bold">1-4</span> of <span className="text-on-surface font-bold">24</span> services</p>
                <div className="flex gap-2">
                    <button className="p-3 rounded-xl border border-zinc-200 text-zinc-400 hover:bg-white hover:text-primary transition-all">
                        <span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
                    </button>
                    <button className="p-3 rounded-xl bg-white shadow-sm text-primary font-bold px-6">1</button>
                    <button className="p-3 rounded-xl border border-zinc-200 text-zinc-600 hover:bg-white transition-all px-6">2</button>
                    <button className="p-3 rounded-xl border border-zinc-200 text-zinc-600 hover:bg-white transition-all px-6">3</button>
                    <button className="p-3 rounded-xl border border-zinc-200 text-zinc-400 hover:bg-white hover:text-primary transition-all">
                        <span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
                    </button>
                </div>
            </div>
        </div>
    </>)
}