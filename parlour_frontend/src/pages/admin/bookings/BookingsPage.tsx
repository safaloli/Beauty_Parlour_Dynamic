export default function BookingsPage() {
    return (<>
        {/* <!-- Summary Bar: The Curated Metrics --> */}
        <section className="grid grid-cols-4 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border-none flex flex-col justify-between h-40">
                <span className="text-label font-bold text-stone-500 uppercase tracking-widest text-[10px]">Today's Total</span>
                <div className="flex items-baseline gap-2">
                    <h2 className="text-5xl font-extrabold text-primary">24</h2>
                    <span className="text-sm font-semibold text-green-600">+12%</span>
                </div>
                <p className="text-xs text-stone-400">Scheduled appointments</p>
            </div>
            <div className="bg-primary-container p-8 rounded-lg shadow-sm border-none flex flex-col justify-between h-40">
                <span className="text-label font-bold text-on-primary-container uppercase tracking-widest text-[10px]">Pending Confirmation</span>
                <div className="flex items-baseline gap-2">
                    <h2 className="text-5xl font-extrabold text-primary">08</h2>
                    <span className="material-symbols-outlined text-primary-container-on" data-icon="pending_actions">pending_actions</span>
                </div>
                <p className="text-xs text-on-primary-container/70">Awaiting client response</p>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border-none flex flex-col justify-between h-40">
                <span className="text-label font-bold text-stone-500 uppercase tracking-widest text-[10px]">Revenue Projection</span>
                <div className="flex items-baseline gap-2 text-primary">
                    <span className="text-2xl font-bold">$</span>
                    <h2 className="text-5xl font-extrabold">3.2k</h2>
                </div>
                <p className="text-xs text-stone-400">Estimated for current week</p>
            </div>
            <div className="bg-secondary-fixed p-8 rounded-lg shadow-sm border-none flex flex-col justify-between h-40">
                <span className="text-label font-bold text-on-secondary-fixed uppercase tracking-widest text-[10px]">VIP Attendance</span>
                <div className="flex items-baseline gap-2">
                    <h2 className="text-5xl font-extrabold text-on-secondary-fixed">98%</h2>
                    <span className="material-symbols-outlined text-on-secondary-fixed" data-icon="star" >star</span>
                </div>
                <p className="text-xs text-on-secondary-fixed/70">Member loyalty rating</p>
            </div>
        </section>
        {/* <!-- Advanced Filtering & Batch Actions --> */}
        <section className="flex flex-col md:flex-row justify-between items-end gap-6 bg-surface-container-low p-8 rounded-lg">
            <div className="flex flex-wrap gap-4 items-center">
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-stone-500 uppercase px-1">Service Type</label>
                    <select className="block w-48 rounded-xl border-none bg-surface-container-lowest text-sm py-2.5 focus:ring-1 focus:ring-primary">
                        <option>All Services</option>
                        <option>Hair Styling</option>
                        <option>Manicure</option>
                        <option>Facial Therapy</option>
                        <option>Bridal Package</option>
                    </select>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-stone-500 uppercase px-1">Status</label>
                    <select className="block w-40 rounded-xl border-none bg-surface-container-lowest text-sm py-2.5 focus:ring-1 focus:ring-primary">
                        <option>Any Status</option>
                        <option>Confirmed</option>
                        <option>Pending</option>
                        <option>Completed</option>
                    </select>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-stone-500 uppercase px-1">Date Range</label>
                    <button className="flex items-center justify-between w-56 rounded-xl bg-surface-container-lowest text-sm py-2.5 px-4 text-stone-600">
                        <span>Oct 12 - Oct 19</span>
                        <span className="material-symbols-outlined text-lg" data-icon="calendar_today">calendar_today</span>
                    </button>
                </div>
            </div>
            <div className="flex gap-3">
                <button className="px-6 py-2.5 rounded-xl text-stone-600 font-bold text-sm bg-surface-container-lowest hover:bg-stone-200 transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg" data-icon="ios_share">ios_share</span> Export
                </button>
                <div className="h-10 w-[1px] bg-stone-300"></div>
                <button className="px-6 py-2.5 rounded-xl bg-primary text-on-primary font-bold text-sm shadow-md hover:translate-y-[-1px] transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg" data-icon="task_alt">task_alt</span> Approve Selected
                </button>
            </div>
        </section>
        {/* <!-- Dense Data Table --> */}
        <section className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-surface-container-low/50 border-b border-stone-100">
                            <th className="p-6 w-12 text-center">
                                <input className="rounded text-primary focus:ring-primary border-outline-variant w-5 h-5 cursor-pointer" type="checkbox" />
                            </th>
                            <th className="py-4 px-6 text-[10px] font-extrabold text-stone-400 uppercase tracking-[0.2em]">Client</th>
                            <th className="py-4 px-6 text-[10px] font-extrabold text-stone-400 uppercase tracking-[0.2em]">Service</th>
                            <th className="py-4 px-6 text-[10px] font-extrabold text-stone-400 uppercase tracking-[0.2em]">Schedule</th>
                            <th className="py-4 px-6 text-[10px] font-extrabold text-stone-400 uppercase tracking-[0.2em]">Status</th>
                            <th className="py-4 px-6 text-[10px] font-extrabold text-stone-400 uppercase tracking-[0.2em]">Professional</th>
                            <th className="py-4 px-6 text-right"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-50">
                        {/* <!-- Row 1 --> */}
                        <tr className="group hover:bg-surface-container-low/30 transition-colors">
                            <td className="p-6 text-center">
                                <input className="rounded text-primary focus:ring-primary border-outline-variant w-5 h-5 cursor-pointer" type="checkbox" />
                            </td>
                            <td className="py-5 px-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center font-bold text-primary">EJ</div>
                                    <div>
                                        <p className="text-sm font-bold text-stone-900">Elena Jervis</p>
                                        <p className="text-xs text-stone-500">elena.j@example.com</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-5 px-6">
                                <span className="text-xs font-semibold px-3 py-1 bg-stone-100 rounded-full text-stone-600">Silk Press &amp; Style</span>
                            </td>
                            <td className="py-5 px-6">
                                <p className="text-sm font-bold text-stone-800">Oct 14, 2023</p>
                                <p className="text-xs text-stone-500">10:30 AM - 12:00 PM</p>
                            </td>
                            <td className="py-5 px-6">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-green-100 text-green-700">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> CONFIRMED
                                </span>
                            </td>
                            <td className="py-5 px-6">
                                <div className="flex items-center gap-2">
                                    <img className="w-6 h-6 rounded-full object-cover" data-alt="close up profile of a professional beauty stylist focusing on work" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-sroQ6NIqm7U0PkGxGhC1oXZ6k0KXaMzN1Et7TuMcqd1pY1pZgG4qMlfw2BTmVF-u_nzoaxi4XdA7lQekBquKP83gblEviA9zw3vKwglqei5Sqk1R2AjV6foOGRV5knI44iRg-cuhzR7rWJ4wcOdNPfsgv0y0Vu4u4Lg9w7K5-OOjYl_daQzKNnVHoKVH9_WCdgamXEZp9dzD1cXpZWeqnC6zWmA6Dnrsg3CsWXURxkWJJnzvYM3e850pvQeNHNSw-BsAH01EQNo" />
                                    <span className="text-sm font-medium">Marcello B.</span>
                                </div>
                            </td>
                            <td className="py-5 px-6 text-right">
                                <button className="text-stone-400 hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined" data-icon="more_vert">more_vert</span>
                                </button>
                            </td>
                        </tr>
                        {/* <!-- Row 2 --> */}
                        <tr className="group hover:bg-surface-container-low/30 transition-colors">
                            <td className="p-6 text-center">
                                <input checked className="rounded text-primary focus:ring-primary border-outline-variant w-5 h-5 cursor-pointer" type="checkbox" />
                            </td>
                            <td className="py-5 px-6">
                                <div className="flex items-center gap-4">
                                    <img className="w-10 h-10 rounded-full object-cover" data-alt="portrait of a male client in a professional setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXBvyJJXyQyYr2NA6URMaCPH38G4j5KibcIBKur5HlcNc3ryLUicAXbTt39KzMvJkwGMIfdj-_QvsFF9phJeLu6EYBx1MNxklddM921lqCdxjS8iE3luYYgaGU1dmkCYWX2x9BY-Oi9yMp1BqC_Dg-PPJ4Bf4SEao7CdIfhvL2GG2ry3m0x8rcT0b1C-Nx-wxnlMcXhefOp4OvY5jU_flTUna89-BJhraRhL_685nDZJdQJc6-2RXWXkleBEvyETU6ziGOagdiJRI" />
                                    <div>
                                        <p className="text-sm font-bold text-stone-900">Julian Thorne</p>
                                        <p className="text-xs text-stone-500">j.thorne@business.co</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-5 px-6">
                                <span className="text-xs font-semibold px-3 py-1 bg-stone-100 rounded-full text-stone-600">Precision Beard Trim</span>
                            </td>
                            <td className="py-5 px-6">
                                <p className="text-sm font-bold text-stone-800">Oct 14, 2023</p>
                                <p className="text-xs text-stone-500">01:15 PM - 02:00 PM</p>
                            </td>
                            <td className="py-5 px-6">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span> PENDING
                                </span>
                            </td>
                            <td className="py-5 px-6">
                                <div className="flex items-center gap-2">
                                    <img className="w-6 h-6 rounded-full object-cover" data-alt="professional male barber with apron and scissors" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDacuTDS320KfJtqV65a_wE3EIyIFAKoOgcBezxNQSRkI566pBxDaCvi6HpLm6lC0ywCRGP52XUV6a7upeIUnxqMuzmUlM2rDJ7c4LAxsNFfZQPRMt4T71mNVl6usaj3iYgRXWWGKgoJSgNcyeE251Usxn5s3119cNuB4GKhJR36cXtgIlmHhX36d69iDVDgmRODrK1c5AtO4YzCQHrd4jcdDzOhn8BPGuehK8iFGOb5JVjwmZoyTZRXkgsMPWcM63QDiMkS_7ceBE" />
                                    <span className="text-sm font-medium">David K.</span>
                                </div>
                            </td>
                            <td className="py-5 px-6 text-right">
                                <button className="text-stone-400 hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined" data-icon="more_vert">more_vert</span>
                                </button>
                            </td>
                        </tr>
                        {/* <!-- Row 3 --> */}
                        <tr className="group hover:bg-surface-container-low/30 transition-colors">
                            <td className="p-6 text-center">
                                <input className="rounded text-primary focus:ring-primary border-outline-variant w-5 h-5 cursor-pointer" type="checkbox" />
                            </td>
                            <td className="py-5 px-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center font-bold text-on-secondary-container">SH</div>
                                    <div>
                                        <p className="text-sm font-bold text-stone-900">Sophia Halloway</p>
                                        <p className="text-xs text-stone-500">sophia.h@lifestyle.com</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-5 px-6">
                                <span className="text-xs font-semibold px-3 py-1 bg-stone-100 rounded-full text-stone-600">Full Balayage Art</span>
                            </td>
                            <td className="py-5 px-6">
                                <p className="text-sm font-bold text-stone-800">Oct 15, 2023</p>
                                <p className="text-xs text-stone-500">09:00 AM - 12:30 PM</p>
                            </td>
                            <td className="py-5 px-6">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-green-100 text-green-700">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> CONFIRMED
                                </span>
                            </td>
                            <td className="py-5 px-6">
                                <div className="flex items-center gap-2">
                                    <img className="w-6 h-6 rounded-full object-cover" data-alt="female master stylist with artistic background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzUJPny1Kz2LQD2jdZ643_oUTk7gr0lyl7CaFsfmGXA2prQ98Onzi0ItH3Ptw-_HFO9YJvrNXc_gn7nmwOjkXOYf2HJUxMvilWXBzIHWNFVg_5TPIoEgc8kAaj280PBHgVxzNgrTEgMvYCcycs-f4CpK2WbO-QbWbd-HbwuVEPLtwmF31YRRB_a2SE3zN_I_uUl73NWPKt-gNbRINhhSOkt6qiFmKjoTM0ct34_RNb_7bkVS9uiyP7oo17NvoWqhM-4nNkJbQTnPg" />
                                    <span className="text-sm font-medium">Sarah W.</span>
                                </div>
                            </td>
                            <td className="py-5 px-6 text-right">
                                <button className="text-stone-400 hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined" data-icon="more_vert">more_vert</span>
                                </button>
                            </td>
                        </tr>
                        {/* <!-- Row 4 --> */}
                        <tr className="group hover:bg-surface-container-low/30 transition-colors bg-stone-50/50">
                            <td className="p-6 text-center">
                                <input className="rounded text-primary focus:ring-primary border-outline-variant w-5 h-5 cursor-pointer" type="checkbox" />
                            </td>
                            <td className="py-5 px-6">
                                <div className="flex items-center gap-4 opacity-60">
                                    <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center font-bold text-stone-500">BM</div>
                                    <div>
                                        <p className="text-sm font-bold text-stone-900 line-through">Burt Macklin</p>
                                        <p className="text-xs text-stone-500">bm.fbi@example.com</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-5 px-6">
                                <span className="text-xs font-semibold px-3 py-1 bg-stone-100 rounded-full text-stone-400">Mens Wash &amp; Cut</span>
                            </td>
                            <td className="py-5 px-6">
                                <p className="text-sm font-bold text-stone-400">Oct 15, 2023</p>
                                <p className="text-xs text-stone-400">03:00 PM - 04:00 PM</p>
                            </td>
                            <td className="py-5 px-6">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-error-container text-error">
                                    <span className="w-1.5 h-1.5 rounded-full bg-error"></span> CANCELLED
                                </span>
                            </td>
                            <td className="py-5 px-6">
                                <div className="flex items-center gap-2 opacity-50">
                                    <img className="w-6 h-6 rounded-full object-cover" data-alt="stylist profile placeholder" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhnN1OEqK6F0VRsUlPVSrnyr-Zn9drWuVL1yF28Uj4hWH5Nz5r1bnGHE6CjTrf_o48X6xXoCaV7PPpjTAhYaqeB4VuiTNgX0bR7_57DvvDlCdiiwp4Fkhee4oJX_ohZLVNyu7Shw_xK5sBrIgLti5GfxfE8ByMZlfID3n5B9X4vG8qrz9Meczue0rEYMFYh1JNb6V_AYisibdCl1lVhreoVWC__Rc1WOTJSPnRZ_DnMssPvx10cbMS_37vuuLF0VfHRpKA22wyr4E" />
                                    <span className="text-sm font-medium">David K.</span>
                                </div>
                            </td>
                            <td className="py-5 px-6 text-right">
                                <button className="text-stone-300 hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined" data-icon="settings_backup_restore">settings_backup_restore</span>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            {/* <!-- Pagination --> */}
            <div className="p-6 bg-surface-container-low/20 flex items-center justify-between border-t border-stone-100">
                <span className="text-xs text-stone-500 font-medium">Showing 1-10 of 245 results</span>
                <div className="flex gap-2">
                    <button className="p-2 border border-stone-200 rounded-lg text-stone-400 hover:bg-white transition-all">
                        <span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
                    </button>
                    <button className="px-3.5 py-1 text-xs font-bold bg-primary text-white rounded-lg">1</button>
                    <button className="px-3.5 py-1 text-xs font-bold text-stone-600 hover:bg-stone-100 rounded-lg">2</button>
                    <button className="px-3.5 py-1 text-xs font-bold text-stone-600 hover:bg-stone-100 rounded-lg">3</button>
                    <button className="px-3.5 py-1 text-xs font-bold text-stone-400 rounded-lg">...</button>
                    <button className="px-3.5 py-1 text-xs font-bold text-stone-600 hover:bg-stone-100 rounded-lg">25</button>
                    <button className="p-2 border border-stone-200 rounded-lg text-stone-400 hover:bg-white transition-all">
                        <span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
                    </button>
                </div>
            </div>
        </section>
        {/* <!-- Customer Card Overlay (Contextual/Detailed) --> */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
                <div className="flex justify-between items-center">
                    <h3 className="text-headline-sm font-semibold text-rose-900">Recent Activity Feed</h3>
                    <button className="text-sm font-bold text-primary flex items-center gap-1">View Full Log <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span></button>
                </div>
                <div className="space-y-4">
                    <div className="bg-surface-container-lowest p-6 rounded-lg flex items-start gap-4 shadow-sm border-l-4 border-amber-400">
                        <div className="bg-amber-100 p-2 rounded-full text-amber-600">
                            <span className="material-symbols-outlined" data-icon="notification_important">notification_important</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold">New Booking Request</p>
                            <p className="text-xs text-stone-500 mt-1">Lila Vance requested "HydraFacial Signature" for tomorrow at 2:00 PM.</p>
                            <div className="flex gap-4 mt-3">
                                <button className="text-xs font-extrabold text-primary underline">Approve Now</button>
                                <button className="text-xs font-extrabold text-stone-400 underline">Dismiss</button>
                            </div>
                        </div>
                        <span className="ml-auto text-[10px] text-stone-400 font-bold uppercase">2 mins ago</span>
                    </div>
                    <div className="bg-surface-container-lowest p-6 rounded-lg flex items-start gap-4 shadow-sm">
                        <div className="bg-stone-100 p-2 rounded-full text-stone-400">
                            <span className="material-symbols-outlined" data-icon="check_circle">check_circle</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold">Reschedule Confirmed</p>
                            <p className="text-xs text-stone-500 mt-1">Julian Thorne confirmed moving appointment to Oct 14th.</p>
                        </div>
                        <span className="ml-auto text-[10px] text-stone-400 font-bold uppercase">1 hour ago</span>
                    </div>
                </div>
            </div>
            {/* <!-- Mini Insights/Summary Panel --> */}
            <div className="bg-stone-900 text-stone-100 p-8 rounded-lg relative overflow-hidden">
                <div className="relative z-10 space-y-8">
                    <h3 className="text-xl font-bold">Today's Focus</h3>
                    <div className="space-y-6">
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <div>
                                <p className="text-2xl font-bold">03</p>
                                <p className="text-xs text-stone-400 font-medium">No-Shows Expected</p>
                            </div>
                            <span className="material-symbols-outlined text-error" data-icon="warning">warning</span>
                        </div>
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <div>
                                <p className="text-2xl font-bold">12</p>
                                <p className="text-xs text-stone-400 font-medium">VIP Members Today</p>
                            </div>
                            <span className="material-symbols-outlined text-secondary" data-icon="diamond">diamond</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-2xl font-bold">85%</p>
                                <p className="text-xs text-stone-400 font-medium">Daily Target Met</p>
                            </div>
                            <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin-slow"></div>
                        </div>
                    </div>
                    <button className="w-full py-4 bg-white/10 hover:bg-white/20 rounded-xl font-bold text-sm transition-all">Open Schedule View</button>
                </div>
                {/* <!-- Abstract Design Decor --> */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            </div>
        </section>
    </>)
}