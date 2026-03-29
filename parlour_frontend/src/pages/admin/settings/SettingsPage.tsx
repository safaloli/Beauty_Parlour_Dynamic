export default function SettingPage() {
    return (<>
        <div className="flex justify-between items-end mb-10">
            <div>
                <span className="text-xs font-bold text-secondary uppercase tracking-[0.2em] mb-2 block">Configuration Hub</span>
                <h1 className="text-5xl font-bold tracking-tight text-primary">Website Settings</h1>
            </div>
            <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-semibold shadow-lg hover:translate-y-[-2px] transition-all active:scale-95 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">save</span>
                Publish Changes
            </button>
        </div>
        {/* <!-- Tabbed Navigation --> */}
        <div className="flex gap-2 p-1.5 bg-surface-container-low rounded-2xl mb-10 w-fit">
            <button className="px-8 py-3 rounded-xl text-sm font-bold transition-all bg-white text-primary shadow-sm">General</button>
            <button className="px-8 py-3 rounded-xl text-sm font-medium transition-all text-stone-500 hover:text-primary">Branding</button>
            <button className="px-8 py-3 rounded-xl text-sm font-medium transition-all text-stone-500 hover:text-primary">Social Media</button>
            <button className="px-8 py-3 rounded-xl text-sm font-medium transition-all text-stone-500 hover:text-primary">Operations &amp; Location</button>
        </div>
        {/* <!-- Bento Grid Settings Container --> */}
        <div className="grid grid-cols-12 gap-8">
            {/* <!-- Left Column: Core General Info --> */}
            <div className="col-span-8 flex flex-col gap-8">
                <div className="bg-surface-container-lowest p-10 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.03)]">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">info</span>
                        </div>
                        <h3 className="text-xl font-bold text-primary">Basic Identity</h3>
                    </div>
                    <div className="space-y-8">
                        <div className="group">
                            <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Parlour Name</label>
                            <input className="w-full bg-surface border-none focus:ring-1 focus:ring-primary rounded-lg py-4 px-6 text-on-surface font-medium transition-all group-hover:bg-white border border-transparent group-focus-within:bg-white group-focus-within:border-primary/20" type="text" value="New Jashmine Beauty Parlour" />
                        </div>
                        <div className="group">
                            <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Site Meta Description</label>
                            <textarea className="w-full bg-surface border-none focus:ring-1 focus:ring-primary rounded-lg py-4 px-6 text-on-surface font-medium transition-all group-hover:bg-white border border-transparent group-focus-within:bg-white group-focus-within:border-primary/20" rows={3}>The premier luxury beauty experience in the heart of the city. Expert hair styling, skincare, and bridal makeovers by Jashmine.</textarea>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                            <div className="group">
                                <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Contact Email</label>
                                <input className="w-full bg-surface border-none focus:ring-1 focus:ring-primary rounded-lg py-4 px-6 text-on-surface font-medium" type="email" value="hello@newjashmine.com" />
                            </div>
                            <div className="group">
                                <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Contact Phone</label>
                                <input className="w-full bg-surface border-none focus:ring-1 focus:ring-primary rounded-lg py-4 px-6 text-on-surface font-medium" type="tel" value="+1 (555) 927-4643" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-primary-container/30 p-10 rounded-lg border border-primary-container/50">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-xl font-bold text-primary mb-2">Service Maintenance Mode</h3>
                            <p className="text-on-primary-container text-sm">Take the online booking system offline for maintenance or holidays.</p>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                            <input className="sr-only peer" type="checkbox" value="" />
                            <div className="w-14 h-8 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Right Column: Visual Previews & Quick Stats --> */}
            <div className="col-span-4 flex flex-col gap-8">
                <div className="bg-surface-container-lowest p-8 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.03)] flex flex-col items-center text-center">
                    <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-6 self-start">Favicon &amp; Iconography</label>
                    <div className="w-24 h-24 rounded-2xl bg-primary-container flex items-center justify-center mb-6 overflow-hidden">
                        <img alt="Parlour Logo Small" className="w-full h-full object-cover" data-alt="minimalist and elegant rose gold floral logo design on a soft cream background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ4KkwqFOLRQblo69zdT1CCYNddDCKnvXO4E_lZJ82ccRHoHKzGXr3LSVyBYkRlhTebMr8WKbnyh8PZVFwFrd-a3_9m6phvBuPjn7yVnC_NYya9Td8AL-IobgIiHsxq8LRUkitytH4u4dtYTQ6TUBrSr-9eEGxJmdV5hqAyZ-9HXLJHpAw_D8lGCn2boQRWW3xThpxKHoZQUNRfeUOkvSQryUtxyhux3VSZJUCsKYjyA8ualQP7idjORVzWTw6zlVFq-UlbqtyNo8" />
                    </div>
                    <button className="text-primary font-bold text-sm hover:underline flex items-center gap-2">
                        <span className="material-symbols-outlined text-base">upload</span> Change Asset
                    </button>
                </div>
                <div className="bg-secondary-container/10 p-8 rounded-lg border border-secondary-fixed flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-secondary">stars</span>
                        <h4 className="font-bold text-on-secondary-container">SEO Health</h4>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-stone-500">Google Visibility</span>
                            <span className="text-secondary font-bold">Excellent (92%)</span>
                        </div>
                        <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-secondary h-full w-[92%]"></div>
                        </div>
                        <p className="text-[11px] text-stone-400 italic">Last indexed: 2 hours ago</p>
                    </div>
                </div>
                <div className="bg-inverse-surface p-8 rounded-lg text-white">
                    <h4 className="font-bold mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary-fixed">tips_and_updates</span>
                        Expert Tip
                    </h4>
                    <p className="text-sm text-stone-400 leading-relaxed">
                        Adding your parlour's <span className="text-primary-fixed">Mission Statement</span> to the General Description helps improve search ranking for local beauty services.
                    </p>
                </div>
            </div>
            {/* <!-- Full Width Section: Map & Location --> */}
            <div className="col-span-12">
                <div className="bg-surface-container-lowest p-10 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.03)] grid grid-cols-2 gap-12">
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">map</span>
                            </div>
                            <h3 className="text-xl font-bold text-primary">Business Location</h3>
                        </div>
                        <div className="space-y-6">
                            <div className="group">
                                <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Street Address</label>
                                <input className="w-full bg-surface border-none focus:ring-1 focus:ring-primary rounded-lg py-4 px-6 text-on-surface font-medium" type="text" value="124 Golden Silk Way, Blossom District" />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="group">
                                    <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">City</label>
                                    <input className="w-full bg-surface border-none focus:ring-1 focus:ring-primary rounded-lg py-4 px-6 text-on-surface font-medium" type="text" value="London" />
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Postal Code</label>
                                    <input className="w-full bg-surface border-none focus:ring-1 focus:ring-primary rounded-lg py-4 px-6 text-on-surface font-medium" type="text" value="W1J 7JZ" />
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-6 bg-surface rounded-xl border border-primary/5">
                                <span className="material-symbols-outlined text-primary">verified_user</span>
                                <div>
                                    <p className="text-sm font-bold text-primary">Google Maps Verified</p>
                                    <p className="text-xs text-stone-400">Syncs automatically with local search.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative rounded-lg overflow-hidden h-[400px] shadow-inner bg-stone-100 border border-stone-200">
                        {/* <!-- Placeholder for map --> */}
                        <img className="w-full h-full object-cover" data-alt="clean minimalist city map illustration showing high-end shopping district with soft beige and gray tones" data-location="London" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDssoV7Tq7m94iY2jvO0EYUwovtKVnEi3W1CqfxctqduBN4GpFxcJ-RfjFP85WW-tdOMgotUk5ys3mHdlMlgivBh9ZvJ5CDDwg4bqtoAA5thkpidYtN8Id5iCA8x6ox4bPEkvidoxEgDHGW7jwZ4syZWaMkD9vFyfezEyA1BGjHnW3W62zedPP7052rV_GpCDIo9CVefHlX4UmRBGZHqGRZsM6BDQCjT_07wfSJiR7ozBy2urcUrwRgqIwvCoVSOGGV1d79KcuEm6Q" />
                        <div className="absolute inset-0 bg-primary/10 backdrop-none flex items-center justify-center">
                            <div className="bg-white/90 backdrop-blur-md p-4 rounded-full shadow-lg border border-primary/20">
                                <span className="material-symbols-outlined text-primary text-4xl">location_on</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        {/* <!-- Floating Action Bar for Mobile/Sub-tasks --> */}
        <div className="mt-20 flex items-center justify-center border-t border-stone-100 pt-10">
            <div className="flex gap-4 items-center text-stone-400 text-sm">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-lg">history</span> Last edited June 12, 2024</span>
                <span className="text-stone-200">|</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-lg">person</span> by Jashmine Admin</span>
            </div>
        </div>

    </>)
}