export default function TrainingPage() {
    return (<>
        {/* <!-- Page Content --> */}
        <div className="pb-4 flex items-end justify-between">
            <div>
                <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2">
                    <span>Admin</span>
                    <span className="material-symbols-outlined text-[10px]" data-icon="chevron_right">chevron_right</span>
                    <span className="text-primary/70">Training Courses</span>
                </nav>
                <h2 className="text-4xl font-bold tracking-tight text-primary">Training Courses Management</h2>
            </div>
            <button className="bg-secondary-fixed text-on-secondary-fixed px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-sm hover:shadow-md transition-all active:scale-95">
                <span className="material-symbols-outlined" data-icon="add_circle">add_circle</span>
                Add New Course
            </button>
        </div>
        {/* <!-- Header Stats --> */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border border-stone-100/50">
                <p className="text-label-md font-bold text-primary uppercase tracking-widest mb-2">Total Courses</p>
                <h3 className="text-5xl font-bold text-on-surface">24</h3>
            </div>
            <div className="bg-primary-container/30 p-8 rounded-lg shadow-sm border border-primary-container/50">
                <p className="text-label-md font-bold text-primary-container-on uppercase tracking-widest mb-2">Active Now</p>
                <h3 className="text-5xl font-bold text-primary">18</h3>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border border-stone-100/50">
                <p className="text-label-md font-bold text-stone-400 uppercase tracking-widest mb-2">Average Fee</p>
                <h3 className="text-5xl font-bold text-on-surface">$850</h3>
            </div>
            <div className="bg-secondary-container/20 p-8 rounded-lg shadow-sm border border-secondary-container/50">
                <p className="text-label-md font-bold text-secondary uppercase tracking-widest mb-2">Completion Rate</p>
                <h3 className="text-5xl font-bold text-secondary">92%</h3>
            </div>
        </div>
        {/* <!-- Course Grid --> */}
        {/* <!-- Filter Bar --> */}
        <div className="flex flex-wrap items-center gap-4 mb-8 bg-white/50 dark:bg-stone-900/50 p-4 rounded-full border border-stone-100/50 backdrop-blur-sm">
            <div className="relative flex-1 min-w-[240px]">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">search</span>
                <input className="w-full pl-12 pr-6 py-2.5 bg-white dark:bg-stone-800 border-none rounded-full text-sm focus:ring-2 focus:ring-primary/40 transition-all shadow-sm" placeholder="Search course name..." type="text" />
            </div>
            <div className="flex items-center gap-3 overflow-x-auto pb-1 md:pb-0">
                <select className="bg-white dark:bg-stone-800 border-none rounded-full py-2.5 px-6 text-sm text-stone-600 dark:text-stone-300 focus:ring-2 focus:ring-primary/40 shadow-sm cursor-pointer hover:bg-stone-50 transition-colors appearance-none">
                    <option>All Categories</option>
                    <option>Makeup</option>
                    <option>Hair Artistry</option>
                    <option>Skin Care</option>
                    <option>Management</option>
                </select>
                <select className="bg-white dark:bg-stone-800 border-none rounded-full py-2.5 px-6 text-sm text-stone-600 dark:text-stone-300 focus:ring-2 focus:ring-primary/40 shadow-sm cursor-pointer hover:bg-stone-50 transition-colors appearance-none">
                    <option>All Durations</option>
                    <option>Short Term</option>
                    <option>Long Term</option>
                </select>
                <select className="bg-white dark:bg-stone-800 border-none rounded-full py-2.5 px-6 text-sm text-stone-600 dark:text-stone-300 focus:ring-2 focus:ring-primary/40 shadow-sm cursor-pointer hover:bg-stone-50 transition-colors appearance-none">
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Draft</option>
                </select>
                <button className="flex items-center gap-2 bg-primary-container text-on-primary-container py-2.5 px-6 rounded-full font-bold text-sm hover:opacity-90 transition-all active:scale-95">
                    <span className="material-symbols-outlined text-sm">filter_list</span>
                    <span>Apply Filters</span>
                </button>
            </div>
        </div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* <!-- Card 1 --> */}
            <div className="group bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col">
                <div className="relative h-56 overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="close-up of a professional makeup artist applying soft blush to a model's cheek with a high-end brush in a bright studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7qRN0SXiTBsPI50ulQs3_VybUBIwF0x1_Ly6v3lib9SqAoa0xZ7QEREskuQagiMdVvOIA7oYV0PhBK70vkQrXlpMR_Dw4u0nLUI6O9T-BgndttTwgeIf6S9cQAvCyZFME04MgC9Ga4zxipG1M1B8fnTj-gxhTUxuk4K956hWJGcdVfxd-x3IrsRRZBh7ywLdAefRsWTFSW6ycfg7AuDJwVtj5KsyJ22fqD2eqcTPAPzSLZ3u0Uq3PjZmJU2iY7l-tO73XC54Kgd8" />
                    <div className="absolute top-4 left-4">
                        <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">Active</span>
                    </div>
                    <div className="absolute bottom-4 right-4 flex gap-2 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-stone-700 flex items-center justify-center hover:bg-primary hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">edit</span>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-stone-700 flex items-center justify-center hover:bg-primary hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">content_copy</span>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-error flex items-center justify-center hover:bg-error hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">delete</span>
                        </button>
                    </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                    <div className="mb-4">
                        <h4 className="text-xl font-bold text-on-surface mb-2">Mastering Editorial Makeup</h4>
                        <p className="text-stone-500 text-sm leading-relaxed line-clamp-2">Learn the secrets of high-fashion photography makeup and lighting techniques used in top industry studios.</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-stone-50">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-stone-400">
                                <span className="material-symbols-outlined text-sm">schedule</span>
                                <span className="text-xs font-semibold">12 Weeks</span>
                            </div>
                            <div className="flex items-center gap-1 text-stone-400">
                                <span className="material-symbols-outlined text-sm">person</span>
                                <span className="text-xs font-semibold">48 Students</span>
                            </div>
                        </div>
                        <span className="text-xl font-bold text-primary">$1,250</span>
                    </div>
                </div>
            </div>
            {/* <!-- Card 2 --> */}
            <div className="group bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col">
                <div className="relative h-56 overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="serene spa setting with neatly stacked white towels, aromatic candles, and smooth river stones on a bamboo mat" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLKyDEGpPxuQ5_rSSxBxtma6RnFo1f6tnWI-93ZPwRECYTl6mFyY_L_XfWJvU5LHeIl01cMvLBS6ChUxgZcQXGBkbOZB0o36lCqjL5STO2O34ceqOV8ltOqRjcFBdQbfPrhzzzHLeNS3CVNusVzU-y1Hjpvp6C7tdBf413pqLmDZHYo0dwjkYvCzM6HO6VW9tI7-JADcaSXJ2xtP6jsy3YBHXPWi5dFsMGWFvCaWfO_Y4C2nEKwYLItmphEvTaKdasq4hgLocht-8" />
                    <div className="absolute top-4 left-4">
                        <span className="bg-stone-400 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">Draft</span>
                    </div>
                    <div className="absolute bottom-4 right-4 flex gap-2 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-stone-700 flex items-center justify-center hover:bg-primary hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">edit</span>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-stone-700 flex items-center justify-center hover:bg-primary hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">content_copy</span>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-error flex items-center justify-center hover:bg-error hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">delete</span>
                        </button>
                    </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                    <div className="mb-4">
                        <h4 className="text-xl font-bold text-on-surface mb-2">Aesthetician Fundamentals</h4>
                        <p className="text-stone-500 text-sm leading-relaxed line-clamp-2">A comprehensive guide to skin anatomy, facial treatments, and chemical peeling procedures.</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-stone-50">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-stone-400">
                                <span className="material-symbols-outlined text-sm">schedule</span>
                                <span className="text-xs font-semibold">8 Weeks</span>
                            </div>
                            <div className="flex items-center gap-1 text-stone-400">
                                <span className="material-symbols-outlined text-sm">person</span>
                                <span className="text-xs font-semibold">0 Students</span>
                            </div>
                        </div>
                        <span className="text-xl font-bold text-primary">$890</span>
                    </div>
                </div>
            </div>
            {/* <!-- Card 3 --> */}
            <div className="group bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col">
                <div className="relative h-56 overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="assorted luxury skincare bottles and gold-capped jars elegantly arranged on a white marble surface with soft shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9i2R4atb_UxV8el9PdwEZ7nAPAjxIVEF3c0oQR683CTpM8oW5-xkR4ylFUBUoGVT4wfNHMKKq2iE_3P8MI31XIJ0TxCw8hVUMNxVSAooisWL12YTcCGOngHALlBqnAeg3lCSWPSwN_0BkzV2K_p7Jmhtp4E5cRk30zxJKPWUJ178LgkqPP83zL9Csb-qbTcSDZxHPcGsmtihM-uxm2TJb_9jhlrY-G4hMJEasMzvfCQWpKYxWldsFk_4ovnoRub7PoCMP4GHwWHE" />
                    <div className="absolute top-4 left-4">
                        <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">Active</span>
                    </div>
                    <div className="absolute bottom-4 right-4 flex gap-2 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-stone-700 flex items-center justify-center hover:bg-primary hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">edit</span>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-stone-700 flex items-center justify-center hover:bg-primary hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">content_copy</span>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-error flex items-center justify-center hover:bg-error hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">delete</span>
                        </button>
                    </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                    <div className="mb-4">
                        <h4 className="text-xl font-bold text-on-surface mb-2">Luxury Spa Management</h4>
                        <p className="text-stone-500 text-sm leading-relaxed line-clamp-2">Business operations, staff training, and client retention strategies for premium beauty establishments.</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-stone-50">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-stone-400">
                                <span className="material-symbols-outlined text-sm">schedule</span>
                                <span className="text-xs font-semibold">16 Weeks</span>
                            </div>
                            <div className="flex items-center gap-1 text-stone-400">
                                <span className="material-symbols-outlined text-sm">person</span>
                                <span className="text-xs font-semibold">12 Students</span>
                            </div>
                        </div>
                        <span className="text-xl font-bold text-primary">$2,100</span>
                    </div>
                </div>
            </div>
            {/* <!-- Card 4 --> */}
            <div className="group bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col border border-primary-container/20">
                <div className="relative h-56 overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="close-up of elegant manicured hands with soft pink nail polish resting on a white silk fabric" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyKOHnz0wH7-GLB1ogryxyx0sSTD48qYBCLcIXkokIqGKEuw0cTM60VAD4t_qr7SBuRzteV4OaDAT3Pd10qFW3vt-NxmPvLxaOOr1z2KeqBHOwhFzZUgi8sXFB1UvbFJhy7u07Qm2yQErczYdqIt8PjGFuVLqgh46n9pbl78yGjYXYv1-vgpnurOgNS4lS0ukeyRNniATZTStZrGc349DV4kYP0NptLw6htBhYKKhae-HPf4VZlv4wOQ6bHbJKz4qXPDBvyMkf9xI" />
                    <div className="absolute top-4 left-4">
                        <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">Active</span>
                    </div>
                    <div className="absolute bottom-4 right-4 flex gap-2 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-stone-700 flex items-center justify-center hover:bg-primary hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">edit</span>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-stone-700 flex items-center justify-center hover:bg-primary hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">content_copy</span>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-error flex items-center justify-center hover:bg-error hover:text-white shadow-lg transition-colors">
                            <span className="material-symbols-outlined text-xl">delete</span>
                        </button>
                    </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                    <div className="mb-4">
                        <h4 className="text-xl font-bold text-on-surface mb-2">Advanced Nail Artistry</h4>
                        <p className="text-stone-500 text-sm leading-relaxed line-clamp-2">Gel extensions, 3D designs, and meticulous cuticle care for high-end boutique service.</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-stone-50">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-stone-400">
                                <span className="material-symbols-outlined text-sm">schedule</span>
                                <span className="text-xs font-semibold">6 Weeks</span>
                            </div>
                            <div className="flex items-center gap-1 text-stone-400">
                                <span className="material-symbols-outlined text-sm">person</span>
                                <span className="text-xs font-semibold">32 Students</span>
                            </div>
                        </div>
                        <span className="text-xl font-bold text-primary">$750</span>
                    </div>
                </div>
            </div>
            {/* <!-- Add New Placeholder --> */}
            <button className="group relative h-[480px] rounded-lg border-2 border-dashed border-stone-200 hover:border-primary-container hover:bg-primary-container/5 transition-all duration-300 flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full bg-stone-100 group-hover:bg-primary-container flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-stone-400 group-hover:text-primary text-3xl">add</span>
                </div>
                <div className="text-center">
                    <p className="text-lg font-bold text-stone-400 group-hover:text-primary">Create New Curriculum</p>
                    <p className="text-sm text-stone-400">Start drafting a new training module</p>
                </div>
            </button>
        </div>
    </>)
}