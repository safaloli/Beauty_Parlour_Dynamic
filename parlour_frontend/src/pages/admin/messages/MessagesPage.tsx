export default function MessagesPage() {
    return (<>
        <div className="flex items-end justify-between mb-10">
            <div>
                <h2 className="text-4xl font-bold tracking-tight text-stone-900 mb-2">Message Inbox</h2>
                <p className="text-stone-500 font-medium">Manage client inquiries and booking requests</p>
            </div>
            <div className="flex gap-4">
                <div className="bg-primary-container/30 px-6 py-4 rounded-2xl flex flex-col items-end">
                    <span className="text-2xl font-bold text-primary">12</span>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-primary/70">Unread</span>
                </div>
                <div className="bg-stone-100 px-6 py-4 rounded-2xl flex flex-col items-end">
                    <span className="text-2xl font-bold text-stone-800">148</span>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400">Total Today</span>
                </div>
            </div>
        </div>
        {/* <!-- Bulk Actions Bar --> */}
        <div className="bg-surface-container-lowest rounded-2xl p-4 mb-6 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
                <label className="flex items-center gap-3 px-3 py-2 hover:bg-stone-50 rounded-lg cursor-pointer transition-colors">
                    <input className="rounded border-stone-300 text-primary focus:ring-primary h-5 w-5" type="checkbox" />
                    <span className="text-xs font-bold text-stone-500">Select All</span>
                </label>
                <div className="h-6 w-[1px] bg-stone-200 mx-2"></div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-stone-600 hover:bg-stone-50 rounded-xl text-xs font-bold transition-all">
                        <span className="material-symbols-outlined text-sm" data-icon="mark_email_read">mark_email_read</span>
                        Mark as Read
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-stone-600 hover:bg-stone-50 rounded-xl text-xs font-bold transition-all">
                        <span className="material-symbols-outlined text-sm" data-icon="archive">archive</span>
                        Archive
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-error hover:bg-error-container/30 rounded-xl text-xs font-bold transition-all">
                        <span className="material-symbols-outlined text-sm" data-icon="delete">delete</span>
                        Delete
                    </button>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <button className="p-2 text-stone-400 hover:text-stone-900 transition-colors">
                    <span className="material-symbols-outlined" data-icon="filter_list">filter_list</span>
                </button>
                <button className="p-2 text-stone-400 hover:text-stone-900 transition-colors">
                    <span className="material-symbols-outlined" data-icon="sort">sort</span>
                </button>
            </div>
        </div>
        {/* <!-- Dense Data Table --> */}
        <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-stone-50/50">
                        <th className="py-4 px-6 w-12"></th>
                        <th className="py-4 px-2 w-8 text-xs font-bold text-stone-400 uppercase tracking-widest">St</th>
                        <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">Client Name</th>
                        <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">Phone</th>
                        <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">Message Preview</th>
                        <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">Date</th>
                        <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">Priority</th>
                        <th className="py-4 px-6 text-right text-xs font-bold text-stone-400 uppercase tracking-widest">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                    {/* <!-- Row 1: High Priority / Unread --> */}
                    <tr className="group hover:bg-rose-50/30 transition-colors">
                        <td className="py-3 px-6">
                            <input className="rounded border-stone-300 text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                        </td>
                        <td className="py-3 px-2">
                            <span className="block w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]" title="Unread"></span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-sm font-bold text-stone-900">Julianne Moore</span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-xs font-medium text-stone-500">+1 (555) 012-3456</span>
                        </td>
                        <td className="py-3 px-4">
                            <p className="text-sm text-stone-600 truncate max-w-xs font-semibold">I would like to book a bridal consultation for next Saturday...</p>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-xs text-stone-400 font-medium">10:45 AM</span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-error-container text-error uppercase tracking-wider">High</span>
                        </td>
                        <td className="py-3 px-6 text-right">
                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 text-stone-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-sm" data-icon="reply">reply</span></button>
                                <button className="p-2 text-stone-400 hover:text-stone-600 transition-colors"><span className="material-symbols-outlined text-sm" data-icon="archive">archive</span></button>
                                <button className="p-2 text-stone-400 hover:text-error transition-colors"><span className="material-symbols-outlined text-sm" data-icon="delete">delete</span></button>
                            </div>
                        </td>
                    </tr>
                    {/* <!-- Row 2: Medium Priority / Read --> */}
                    <tr className="group hover:bg-stone-50/50 transition-colors">
                        <td className="py-3 px-6">
                            <input className="rounded border-stone-300 text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                        </td>
                        <td className="py-3 px-2">
                            <span className="block w-2 h-2 rounded-full bg-stone-200" title="Read"></span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-sm font-bold text-stone-800">Sophie Vasseur</span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-xs font-medium text-stone-500">+33 6 12 34 56 78</span>
                        </td>
                        <td className="py-3 px-4">
                            <p className="text-sm text-stone-500 truncate max-w-xs">Checking if you have any cancellations for facial treatments...</p>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-xs text-stone-400 font-medium">09:12 AM</span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-secondary-container/20 text-on-secondary-container uppercase tracking-wider">Med</span>
                        </td>
                        <td className="py-3 px-6 text-right">
                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 text-stone-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-sm" data-icon="reply">reply</span></button>
                                <button className="p-2 text-stone-400 hover:text-stone-600 transition-colors"><span className="material-symbols-outlined text-sm" data-icon="archive">archive</span></button>
                                <button className="p-2 text-stone-400 hover:text-error transition-colors"><span className="material-symbols-outlined text-sm" data-icon="delete">delete</span></button>
                            </div>
                        </td>
                    </tr>
                    {/* <!-- Row 3: Low Priority / Unread --> */}
                    <tr className="group hover:bg-rose-50/30 transition-colors">
                        <td className="py-3 px-6">
                            <input className="rounded border-stone-300 text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                        </td>
                        <td className="py-3 px-2">
                            <span className="block w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]" title="Unread"></span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-sm font-bold text-stone-900">Marcus Wright</span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-xs font-medium text-stone-500">+1 (555) 987-6543</span>
                        </td>
                        <td className="py-3 px-4">
                            <p className="text-sm text-stone-600 truncate max-w-xs font-semibold">Do you offer gift cards for the full package?</p>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-xs text-stone-400 font-medium">Yesterday</span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500 uppercase tracking-wider">Low</span>
                        </td>
                        <td className="py-3 px-6 text-right">
                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 text-stone-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-sm" data-icon="reply">reply</span></button>
                                <button className="p-2 text-stone-400 hover:text-stone-600 transition-colors"><span className="material-symbols-outlined text-sm" data-icon="archive">archive</span></button>
                                <button className="p-2 text-stone-400 hover:text-error transition-colors"><span className="material-symbols-outlined text-sm" data-icon="delete">delete</span></button>
                            </div>
                        </td>
                    </tr>
                    {/* <!-- Row 4 --> */}
                    <tr className="group hover:bg-stone-50/50 transition-colors">
                        <td className="py-3 px-6">
                            <input className="rounded border-stone-300 text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                        </td>
                        <td className="py-3 px-2">
                            <span className="block w-2 h-2 rounded-full bg-stone-200" title="Read"></span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-sm font-bold text-stone-800">Isabella Rossi</span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-xs font-medium text-stone-500">+39 345 678 9101</span>
                        </td>
                        <td className="py-3 px-4">
                            <p className="text-sm text-stone-500 truncate max-w-xs">Thank you for the wonderful service yesterday!</p>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-xs text-stone-400 font-medium">Yesterday</span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500 uppercase tracking-wider">Low</span>
                        </td>
                        <td className="py-3 px-6 text-right">
                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 text-stone-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-sm" data-icon="reply">reply</span></button>
                                <button className="p-2 text-stone-400 hover:text-stone-600 transition-colors"><span className="material-symbols-outlined text-sm" data-icon="archive">archive</span></button>
                                <button className="p-2 text-stone-400 hover:text-error transition-colors"><span className="material-symbols-outlined text-sm" data-icon="delete">delete</span></button>
                            </div>
                        </td>
                    </tr>
                    {/* <!-- Row 5 --> */}
                    <tr className="group hover:bg-rose-50/30 transition-colors">
                        <td className="py-3 px-6">
                            <input className="rounded border-stone-300 text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                        </td>
                        <td className="py-3 px-2">
                            <span className="block w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]" title="Unread"></span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-sm font-bold text-stone-900">David Beckham</span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-xs font-medium text-stone-500">+44 20 7946 0958</span>
                        </td>
                        <td className="py-3 px-4">
                            <p className="text-sm text-stone-600 truncate max-w-xs font-semibold">Rescheduling my appointment from Friday to Monday morning...</p>
                        </td>
                        <td className="py-3 px-4">
                            <span className="text-xs text-stone-400 font-medium">Oct 24</span>
                        </td>
                        <td className="py-3 px-4">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-secondary-container/20 text-on-secondary-container uppercase tracking-wider">Med</span>
                        </td>
                        <td className="py-3 px-6 text-right">
                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 text-stone-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-sm" data-icon="reply">reply</span></button>
                                <button className="p-2 text-stone-400 hover:text-stone-600 transition-colors"><span className="material-symbols-outlined text-sm" data-icon="archive">archive</span></button>
                                <button className="p-2 text-stone-400 hover:text-error transition-colors"><span className="material-symbols-outlined text-sm" data-icon="delete">delete</span></button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
            {/* <!-- Pagination Footer --> */}
            <div className="px-8 py-6 bg-stone-50/50 flex items-center justify-between">
                <p className="text-xs text-stone-500 font-medium">Showing 1 to 5 of 148 messages</p>
                <div className="flex items-center gap-2">
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-stone-200 text-stone-400 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-sm" data-icon="chevron_left">chevron_left</span>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white font-bold text-xs">1</button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-stone-200 text-stone-600 font-bold text-xs hover:border-primary transition-colors">2</button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-stone-200 text-stone-600 font-bold text-xs hover:border-primary transition-colors">3</button>
                    <span className="text-stone-400 px-1">...</span>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-stone-200 text-stone-600 font-bold text-xs hover:border-primary transition-colors">30</button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-stone-200 text-stone-400 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
                    </button>
                </div>
            </div>
        </div>
        {/* <!-- Contextual Assistant (Bento Style Sidebar for Table) --> */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-primary-container p-6 rounded-3xl col-span-1 flex flex-col justify-between">
                <div>
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary mb-4 shadow-sm">
                        <span className="material-symbols-outlined" data-icon="bolt">bolt</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary leading-tight mb-2">Smart Reply Suggestions</h3>
                    <p className="text-sm text-primary/70">AI-powered responses based on your most frequent bridal inquiries.</p>
                </div>
                <button className="mt-6 w-fit px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:shadow-lg transition-all">Configure AI</button>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl col-span-2 shadow-sm flex flex-col justify-between border border-stone-100/50">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-stone-800">Recent Peak Activity</h3>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Last 24 Hours</span>
                </div>
                <div className="flex items-end gap-2 h-24">
                    <div className="flex-1 bg-stone-100 rounded-t-lg h-[40%]"></div>
                    <div className="flex-1 bg-stone-100 rounded-t-lg h-[60%]"></div>
                    <div className="flex-1 bg-stone-100 rounded-t-lg h-[30%]"></div>
                    <div className="flex-1 bg-primary/40 rounded-t-lg h-[90%]"></div>
                    <div className="flex-1 bg-primary rounded-t-lg h-[100%]"></div>
                    <div className="flex-1 bg-stone-100 rounded-t-lg h-[70%]"></div>
                    <div className="flex-1 bg-stone-100 rounded-t-lg h-[50%]"></div>
                    <div className="flex-1 bg-stone-100 rounded-t-lg h-[40%]"></div>
                    <div className="flex-1 bg-stone-100 rounded-t-lg h-[20%]"></div>
                </div>
                <div className="flex justify-between mt-4">
                    <p className="text-xs text-stone-500">Inquiry volume spiked at <span className="text-primary font-bold">11:00 AM</span>.</p>
                    <a className="text-xs font-bold text-primary hover:underline" href="#">View Analytics</a>
                </div>
            </div>
        </div>
    </>)
}