export default function BridalPackagesPage() {
    return (<>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
            <div>
                <h2 className="text-3xl font-bold text-primary tracking-tight">Bridal Package Management</h2>
                <p className="text-on-surface-variant mt-1">Configure your tiered luxury bridal services and pricing</p>
            </div>
            <div className="flex gap-4">
                <button className="px-6 py-3 rounded-xl font-semibold text-primary border border-primary/20 hover:bg-primary-container/20 transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-xl">visibility</span>
                    Preview Pricing
                </button>
                <button className="px-6 py-3 rounded-xl font-semibold bg-primary-container text-on-primary-container hover:bg-primary-fixed-dim transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-xl">add</span>
                    Add Package
                </button>
                <button className="px-8 py-3 rounded-xl font-semibold bg-primary text-on-primary hover:opacity-90 shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-xl">save</span>
                    Save Changes
                </button>
            </div>
        </div>
        <div className="grid grid-cols-12 gap-10">
            {/* <!-- Left Sidebar: Feature Management --> */}
            <div className="col-span-12 lg:col-span-3 space-y-6">
                <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-bold text-primary mb-4">Manage Features</h3>
                    <div className="space-y-3 mb-6">
                        <div className="flex items-center justify-between p-3 bg-surface rounded-xl group hover:bg-surface-container transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-stone-400 cursor-move">drag_indicator</span>
                                <span className="text-sm font-medium">HD Bridal Makeup</span>
                            </div>
                            <button className="text-error opacity-0 group-hover:opacity-100 transition-opacity"><span className="material-symbols-outlined text-lg">delete</span></button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-surface rounded-xl group hover:bg-surface-container transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-stone-400 cursor-move">drag_indicator</span>
                                <span className="text-sm font-medium">Hairstyle</span>
                            </div>
                            <button className="text-error opacity-0 group-hover:opacity-100 transition-opacity"><span className="material-symbols-outlined text-lg">delete</span></button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-surface rounded-xl group hover:bg-surface-container transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-stone-400 cursor-move">drag_indicator</span>
                                <span className="text-sm font-medium">Jewellery</span>
                            </div>
                            <button className="text-error opacity-0 group-hover:opacity-100 transition-opacity"><span className="material-symbols-outlined text-lg">delete</span></button>
                        </div>
                    </div>
                    <button className="w-full py-3 border-2 border-dashed border-outline-variant rounded-xl text-primary font-bold text-sm hover:border-primary hover:bg-primary-container/10 transition-all flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined">add_circle</span>
                        Add New Feature
                    </button>
                </div>
                {/* <!-- Global Config --> */}
                <div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm space-y-6">
                    <h3 className="text-lg font-bold text-primary">Promotional Config</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Most Popular Package</label>
                            <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-1 focus:ring-primary">
                                <option>Standard</option>
                                <option>Basic</option>
                                <option>Premium</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Active Offer Badge</label>
                            <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-1 focus:ring-primary" type="text" value="Wedding Offer" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Global Discount (%)</label>
                            <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-1 focus:ring-primary" type="number" value="10" />
                        </div>
                        <div className="flex items-center justify-between pt-2">
                            <span className="text-sm font-bold text-on-surface">Online Visibility</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input checked className="sr-only peer" type="checkbox" />
                                <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Main Section: Comparison Editor --> */}
            <div className="col-span-12 lg:col-span-9 space-y-10">
                <div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-surface-container flex justify-between items-center">
                        <h3 className="text-xl font-bold text-primary">Tiered Feature Matrix</h3>
                        <div className="flex gap-2">
                            <span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest">Editor Mode</span>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-surface-bright">
                                    <th className="p-6 text-sm font-bold text-stone-500 border-b border-surface-container">Service Feature</th>
                                    <th className="p-6 text-sm font-bold text-center text-primary border-b border-surface-container">Basic Tier</th>
                                    <th className="p-6 text-sm font-bold text-center text-primary border-b border-surface-container bg-primary-container/10">Standard Tier</th>
                                    <th className="p-6 text-sm font-bold text-center text-primary border-b border-surface-container">Premium Tier</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container">
                                {/* <!-- Rows --> */}
                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="p-6 font-medium">HD Bridal Makeup</td>
                                    <td className="p-6 text-center"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center bg-primary-container/5"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                </tr>
                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="p-6 font-medium">Hairstyle</td>
                                    <td className="p-6 text-center"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center bg-primary-container/5"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                </tr>
                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="p-6 font-medium">Jewellery</td>
                                    <td className="p-6 text-center"><input className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center bg-primary-container/5"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                </tr>
                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="p-6 font-medium">Eyelashes</td>
                                    <td className="p-6 text-center"><input className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center bg-primary-container/5"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                </tr>
                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="p-6 font-medium">Facial Prep</td>
                                    <td className="p-6 text-center"><input className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center bg-primary-container/5"><input className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                </tr>
                                <tr className="hover:bg-surface-container-low transition-colors">
                                    <td className="p-6 font-medium">Touchup Kit</td>
                                    <td className="p-6 text-center"><input className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center bg-primary-container/5"><input className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                    <td className="p-6 text-center"><input checked className="w-5 h-5 rounded text-primary focus:ring-primary/20 border-stone-300" type="checkbox" /></td>
                                </tr>
                                {/* <!-- Pricing Row --> */}
                                <tr className="bg-surface-container-low">
                                    <td className="p-6 font-bold text-primary italic">Base Price (Rs)</td>
                                    <td className="p-6">
                                        <input className="w-full bg-white border-none rounded-lg font-bold text-center py-2 focus:ring-1 focus:ring-primary" type="text" value="5000" />
                                    </td>
                                    <td className="p-6 bg-primary-container/20">
                                        <input className="w-full bg-white border-none rounded-lg font-bold text-center py-2 focus:ring-1 focus:ring-primary" type="text" value="8000" />
                                    </td>
                                    <td className="p-6">
                                        <input className="w-full bg-white border-none rounded-lg font-bold text-center py-2 focus:ring-1 focus:ring-primary" type="text" value="12000" />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                {/* <!-- Live Preview Panel --> */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-secondary">visibility</span>
                        <h3 className="text-xl font-bold text-on-surface">Live Customer Preview</h3>
                    </div>
                    <div className="bg-white rounded-lg p-10 border border-stone-100 shadow-2xl">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* <!-- Preview Card 1 --> */}
                            <div className="p-8 rounded-lg border border-stone-100 flex flex-col items-center text-center space-y-6">
                                <h4 className="text-lg font-bold text-stone-400">Basic</h4>
                                <p className="text-4xl font-extrabold text-primary">Rs 5000</p>
                                <ul className="space-y-3 w-full">
                                    <li className="flex items-center justify-center gap-2 text-sm text-stone-600">
                                        <span className="material-symbols-outlined text-green-500 text-lg" >check_circle</span> HD Bridal Makeup
                                    </li>
                                    <li className="flex items-center justify-center gap-2 text-sm text-stone-600">
                                        <span className="material-symbols-outlined text-green-500 text-lg" >check_circle</span> Hairstyle
                                    </li>
                                    <li className="flex items-center justify-center gap-2 text-sm text-stone-300">
                                        <span className="material-symbols-outlined text-lg">cancel</span> Jewellery
                                    </li>
                                </ul>
                                <button className="w-full py-3 rounded-full border border-primary text-primary font-bold text-sm uppercase tracking-widest">Select Plan</button>
                            </div>
                            {/* <!-- Preview Card 2: Featured --> */}
                            <div className="p-8 rounded-lg border-2 border-primary-container bg-primary-container/5 relative flex flex-col items-center text-center space-y-6">
                                <div className="absolute -top-4 bg-primary text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Most Popular</div>
                                <h4 className="text-lg font-bold text-primary">Standard</h4>
                                <p className="text-4xl font-extrabold text-primary">Rs 8000</p>
                                <ul className="space-y-3 w-full">
                                    <li className="flex items-center justify-center gap-2 text-sm text-stone-600">
                                        <span className="material-symbols-outlined text-green-500 text-lg" >check_circle</span> HD Bridal Makeup
                                    </li>
                                    <li className="flex items-center justify-center gap-2 text-sm text-stone-600">
                                        <span className="material-symbols-outlined text-green-500 text-lg" >check_circle</span> Hairstyle
                                    </li>
                                    <li className="flex items-center justify-center gap-2 text-sm text-stone-600">
                                        <span className="material-symbols-outlined text-green-500 text-lg" >check_circle</span> Jewellery
                                    </li>
                                    <li className="flex items-center justify-center gap-2 text-sm text-stone-600">
                                        <span className="material-symbols-outlined text-green-500 text-lg" >check_circle</span> Eyelashes
                                    </li>
                                </ul>
                                <button className="w-full py-3 rounded-full bg-primary text-white font-bold text-sm uppercase tracking-widest shadow-lg shadow-primary/20">Select Plan</button>
                            </div>
                            {/* <!-- Preview Card 3 --> */}
                            <div className="p-8 rounded-lg border border-stone-100 flex flex-col items-center text-center space-y-6">
                                <h4 className="text-lg font-bold text-stone-400">Premium</h4>
                                <p className="text-4xl font-extrabold text-primary">Rs 12000</p>
                                <ul className="space-y-3 w-full">
                                    <li className="flex items-center justify-center gap-2 text-sm text-stone-600">
                                        <span className="material-symbols-outlined text-green-500 text-lg" >check_circle</span> All Features Included
                                    </li>
                                    <li className="flex items-center justify-center gap-2 text-sm text-stone-600">
                                        <span className="material-symbols-outlined text-green-500 text-lg" >check_circle</span> Mini Photoshoot
                                    </li>
                                    <li className="flex items-center justify-center gap-2 text-sm text-stone-600">
                                        <span className="material-symbols-outlined text-green-500 text-lg" >check_circle</span> Dress Setting
                                    </li>
                                </ul>
                                <button className="w-full py-3 rounded-full border border-primary text-primary font-bold text-sm uppercase tracking-widest">Select Plan</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>)
}