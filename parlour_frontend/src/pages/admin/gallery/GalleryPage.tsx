export default function GalleryPage() {
    return (<>
        <div className="space-y-10">
            {/* <!-- Page Actions & Stats --> */}
            <section className="flex flex-col md:flex-row justify-between items-end gap-6">
                <div className="space-y-2">
                    <p className="text-primary font-semibold tracking-wide text-sm">OVERVIEW</p>
                    <h2 className="text-5xl font-bold text-primary tracking-tighter">Visual Portfolio</h2>
                    <p className="text-stone-500 max-w-md">Manage your parlour's visual presence. Upload, categorize, and showcase your best transformations.</p>
                </div>
                <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95">
                    <span className="material-symbols-outlined">add_photo_alternate</span> Add New Gallery
                </button>
            </section>
            {/* <!-- Filters & Bento Grid Controls --> */}
            <section className="flex flex-wrap items-center justify-between gap-4 bg-surface-container-low p-2 rounded-xl">
                <div className="flex p-1 bg-white rounded-lg shadow-sm">
                    <button className="px-6 py-2 rounded-md bg-primary text-on-primary font-bold text-sm transition-all">All</button>
                    <button className="px-6 py-2 rounded-md text-stone-500 font-medium text-sm hover:text-primary transition-all">Bridal</button>
                    <button className="px-6 py-2 rounded-md text-stone-500 font-medium text-sm hover:text-primary transition-all">Party</button>
                    <button className="px-6 py-2 rounded-md text-stone-500 font-medium text-sm hover:text-primary transition-all">Hair</button>
                    <button className="px-6 py-2 rounded-md text-stone-500 font-medium text-sm hover:text-primary transition-all">Training</button>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-lg shadow-sm">
                    <span className="material-symbols-outlined text-stone-400">search</span>
                    <input className="border-none focus:ring-0 text-sm bg-transparent w-48 text-stone-600" placeholder="Search gallery..." type="text" />
                </div>
            </section>
            {/* <!-- Table Container (Tonal Nesting) --> */}
            <div className="bg-surface-container-low rounded-lg p-1 overflow-hidden">
                <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-surface-container-low/50">
                                <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-primary">Transformation</th>
                                <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-primary">Title</th>
                                <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-primary">Category</th>
                                <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-primary text-center">Type</th>
                                <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-primary">Upload Date</th>
                                <th className="px-8 py-5 font-bold text-xs uppercase tracking-widest text-primary text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-surface-container">
                            <tr className="hover:bg-surface-container-low transition-colors group">
                                <td className="px-8 py-4">
                                    <div className="flex items-center -space-x-4">
                                        <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-white z-0 relative">
                                            <img className="w-full h-full object-cover grayscale-[0.5]" data-alt="Before image placeholder" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlsrRUclrgRGSKKznrMIeHKeOLrJbvAH1Gy8Sc1YB5CHg_5Z6j8UegT8s2JLJhYxQcoLjFDc4tKxjv6XNI5Hn1QkioWlCkrANs0BtEXBl1bsnDs0hyW9dFJ9TqcuTZ2PsUXfxLO0bwa65VpZMdiQLq2QAcdSO1rReYV9mkbJ_Juc8l8i7DEyzvvi48qr5Iga1VkQ6kugHGRGabait5Z_c-HgAW7JAYI9sFGVggCrmzKOY5fyNxbVVattT7BNCbYsFhn8Xy-386NBY" />
                                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                                <span className="text-[8px] font-bold text-white uppercase tracking-tighter">Before</span>
                                            </div>
                                        </div>
                                        <div className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-primary-container z-10 relative shadow-md">
                                            <img className="w-full h-full object-cover" data-alt="Royal Bridal Glow After Image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQPdJxF7OrRtfVYvOrPGf_aQs87j9NzoJMpmaWiGeVtEFnagmW6046bygD7n16LbiFuh7FTulnKLewmy6MfujbVIk4DjRsT35kp6FzwNUyePHgmHMKPdukJQF-Je4Oe4AMe1_vCCaUXhwJaUGTeaetalb_EICChTIK2GU3gfBpjsPXBfSiZNOkqGuyGE7VY-5Ul4N5gUf4SlZ992_jryANr0BvyDIY3YXiA_D0ysC3WyrUkRp3ufKUwl08ESOf-ax0zdgE_uyaX8M" />
                                            <div className="absolute bottom-1 right-2">
                                                <span className="text-[8px] font-bold text-white uppercase tracking-tighter bg-secondary/80 px-1 rounded-sm">After</span>
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-4 font-bold text-stone-700">Royal Bridal Glow</td>
                                <td className="px-8 py-4">
                                    <span className="bg-primary-container text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter">Bridal</span>
                                </td>
                                <td className="px-8 py-4 text-center">
                                    <span className="inline-flex items-center gap-1 text-secondary font-bold text-[10px] uppercase bg-secondary-fixed/30 px-2 py-0.5 rounded">
                                        <span className="material-symbols-outlined text-[12px]">compare</span> B&amp;A
                                    </span>
                                </td>
                                <td className="px-8 py-4 text-sm text-stone-500 font-medium">Oct 24, 2023</td>
                                <td className="px-8 py-4 text-right">
                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-primary-container rounded-lg text-primary transition-colors">
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="p-2 hover:bg-error-container rounded-lg text-error transition-colors">
                                            <span className="material-symbols-outlined">delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            <tr className="hover:bg-surface-container-low transition-colors group">
                                <td className="px-8 py-4">
                                    <div className="flex items-center">
                                        <div className="w-16 h-16 rounded-lg overflow-hidden ring-2 ring-primary-container ring-offset-2 relative">
                                            <img className="w-full h-full object-cover" data-alt="Evening Gala Look Single Image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlsrRUclrgRGSKKznrMIeHKeOLrJbvAH1Gy8Sc1YB5CHg_5Z6j8UegT8s2JLJhYxQcoLjFDc4tKxjv6XNI5Hn1QkioWlCkrANs0BtEXBl1bsnDs0hyW9dFJ9TqcuTZ2PsUXfxLO0bwa65VpZMdiQLq2QAcdSO1rReYV9mkbJ_Juc8l8i7DEyzvvi48qr5Iga1VkQ6kugHGRGabait5Z_c-HgAW7JAYI9sFGVggCrmzKOY5fyNxbVVattT7BNCbYsFhn8Xy-386NBY" />
                                            <div className="absolute bottom-0 inset-x-0 bg-black/40 text-[8px] font-bold text-white text-center py-0.5 uppercase">Single</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-4 font-bold text-stone-700">Evening Gala Look</td>
                                <td className="px-8 py-4">
                                    <span className="bg-tertiary-container text-tertiary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter">Party</span>
                                </td>
                                <td className="px-8 py-4 text-center">
                                    <span className="text-stone-400 font-bold text-[10px] uppercase">Portrait</span>
                                </td>
                                <td className="px-8 py-4 text-sm text-stone-500 font-medium">Oct 22, 2023</td>
                                <td className="px-8 py-4 text-right">
                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-primary-container rounded-lg text-primary transition-colors">
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="p-2 hover:bg-error-container rounded-lg text-error transition-colors">
                                            <span className="material-symbols-outlined">delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            <tr className="hover:bg-surface-container-low transition-colors group">
                                <td className="px-8 py-4">
                                    <div className="flex items-center -space-x-4">
                                        <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-white z-0 relative">
                                            <img className="w-full h-full object-cover grayscale-[0.5]" data-alt="Training Session Before" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2LxWRYsz23yiVXcg54CSp0Y7BZ0C2LgwLiNWyXLSbONuYVBWYlIJ8dS5w5ltQnq-gzg1e05xkBcZLmOcZCFebh6Q1jfco30Yl7nw-HsjIxVfWUm583q9wF8-S5hsSqzht7D15YSoKCWThgmFFGVsTAbG0GuUECM8jYpKaPdQgBcYDHbzyiiXEP2FdFHj9l-gubzA4v_ZngJ979uGmum5EUjPVmlmFjkDXLA9f6LOcOn9EYhfFDPMMVMVR5BUleO59vGP7vowLhQ8" />
                                        </div>
                                        <div className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-primary-container z-10 relative shadow-md">
                                            <img className="w-full h-full object-cover" data-alt="Advanced Updo Workshop After" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2LxWRYsz23yiVXcg54CSp0Y7BZ0C2LgwLiNWyXLSbONuYVBWYlIJ8dS5w5ltQnq-gzg1e05xkBcZLmOcZCFebh6Q1jfco30Yl7nw-HsjIxVfWUm583q9wF8-S5hsSqzht7D15YSoKCWThgmFFGVsTAbG0GuUECM8jYpKaPdQgBcYDHbzyiiXEP2FdFHj9l-gubzA4v_ZngJ979uGmum5EUjPVmlmFjkDXLA9f6LOcOn9EYhfFDPMMVMVR5BUleO59vGP7vowLhQ8" />
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-4 font-bold text-stone-700">Advanced Updo Workshop</td>
                                <td className="px-8 py-4">
                                    <span className="bg-secondary-container/20 text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter">Training</span>
                                </td>
                                <td className="px-8 py-4 text-center">
                                    <span className="inline-flex items-center gap-1 text-secondary font-bold text-[10px] uppercase bg-secondary-fixed/30 px-2 py-0.5 rounded">
                                        <span className="material-symbols-outlined text-[12px]">compare</span> B&amp;A
                                    </span>
                                </td>
                                <td className="px-8 py-4 text-sm text-stone-500 font-medium">Oct 20, 2023</td>
                                <td className="px-8 py-4 text-right">
                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-primary-container rounded-lg text-primary transition-colors">
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="p-2 hover:bg-error-container rounded-lg text-error transition-colors">
                                            <span className="material-symbols-outlined">delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            {/* <!-- Side Drawer / Add Gallery Form (Displayed as an inline section for preview) --> */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 bg-surface-container-lowest rounded-lg p-10 shadow-[0_20px_40px_rgba(111,89,87,0.06)] space-y-8">
                    <div className="border-b border-surface-container pb-6">
                        <h3 className="text-2xl font-bold text-primary tracking-tight">Add New Gallery Entry</h3>
                        <p className="text-stone-500 text-sm">Fill in the details to showcase your latest work in the portfolio.</p>
                    </div>
                    <form className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* <!-- Upload Section --> */}
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-primary uppercase tracking-widest">Image Upload</label>
                                <div className="relative h-64 w-full border-2 border-dashed border-outline-variant rounded-lg bg-surface-container-low flex flex-col items-center justify-center cursor-pointer group hover:bg-white transition-all">
                                    <span className="material-symbols-outlined text-4xl text-stone-400 group-hover:text-primary transition-colors">cloud_upload</span>
                                    <p className="text-stone-500 text-sm font-medium mt-2">Drag and drop or click to upload</p>
                                    <p className="text-[10px] text-stone-400 uppercase font-bold mt-1">PNG, JPG up to 10MB</p>
                                </div>
                            </div>
                            {/* <!-- Details Section --> */}
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-primary uppercase tracking-widest">Gallery Title</label>
                                    <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary-container transition-all" placeholder="e.g. Traditional Bridal Transformation" type="text" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-primary uppercase tracking-widest">Category</label>
                                    <select className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary-container transition-all">
                                        <option>Select Category</option>
                                        <option>Bridal</option>
                                        <option>Party</option>
                                        <option>Hair</option>
                                        <option>Training</option>
                                    </select>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg">
                                    <div>
                                        <p className="font-bold text-primary text-sm">Before/After Tag</p>
                                        <p className="text-stone-500 text-[10px] font-semibold uppercase">Mark as a transformation</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input className="sr-only peer" type="checkbox" value="" />
                                        <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-primary uppercase tracking-widest">Description</label>
                            <textarea className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary-container transition-all" placeholder="Briefly describe the techniques used or the story behind this look..." rows={4}></textarea>
                        </div>
                        <div className="flex justify-end gap-4 pt-4">
                            <button className="px-8 py-4 text-primary font-bold hover:bg-primary-container/20 rounded-lg transition-colors" type="button">Discard</button>
                            <button className="bg-primary text-on-primary px-10 py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95" type="submit">Save Gallery Entry</button>
                        </div>
                    </form>
                </div>
                {/* <!-- Guidance / Info Card --> */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-secondary-fixed text-on-secondary-fixed p-8 rounded-lg shadow-xl shadow-secondary/10 relative overflow-hidden">
                        <div className="relative z-10 space-y-4">
                            <span className="material-symbols-outlined text-4xl">auto_awesome</span>
                            <h4 className="text-2xl font-extrabold tracking-tight">Portfolio Tips</h4>
                            <p className="text-sm font-medium opacity-80 leading-relaxed">
                                High-quality images increase booking rates by up to 40%. Ensure your 'Before/After' shots have consistent lighting for the most dramatic effect.
                            </p>
                            <button className="flex items-center gap-2 font-bold text-sm underline underline-offset-4">
                                Learn about composition
                            </button>
                        </div>
                        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                    </div>
                    <div className="bg-white border border-surface-container rounded-lg p-8 space-y-6">
                        <h4 className="text-primary font-bold text-sm uppercase tracking-widest">Recent Activity</h4>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 mt-2 bg-secondary rounded-full"></div>
                                <div>
                                    <p className="text-xs font-bold text-stone-700 uppercase tracking-tighter">New Upload</p>
                                    <p className="text-xs text-stone-500 font-medium italic">"Mehendi Night Look" by Admin</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 mt-2 bg-stone-200 rounded-full"></div>
                                <div>
                                    <p className="text-xs font-bold text-stone-700 uppercase tracking-tighter">Category Updated</p>
                                    <p className="text-xs text-stone-500 font-medium italic">"Summer Cut" moved to Hair</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </>)
}