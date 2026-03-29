export default function ReviewsPage() {
    return (<>
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
                <nav className="flex items-center gap-2 text-label-md text-outline mb-2">
                    <span>Dashboard</span>
                    <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">chevron_right</span>
                    <span className="text-primary font-semibold">Reviews</span>
                </nav>
                <h1 className="text-4xl font-bold text-on-surface tracking-tight font-headline">Reviews Management</h1>
            </div>
            <button className="bg-secondary-fixed text-on-secondary-fixed px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow active:scale-95 duration-200">
                <span className="material-symbols-outlined" data-icon="stars">stars</span>
                Add Review
            </button>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
            {/* <!-- Reviews Table List (Left side) --> */}
            <div className="xl:col-span-2 space-y-6">
                {/* <!-- Stats Bar --> */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="bg-surface-container-lowest p-6 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.04)] border border-transparent">
                        <p className="text-label-md text-outline uppercase tracking-wider mb-1">Total Reviews</p>
                        <h3 className="text-3xl font-bold text-primary">1,284</h3>
                    </div>
                    <div className="bg-surface-container-lowest p-6 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.04)]">
                        <p className="text-label-md text-outline uppercase tracking-wider mb-1">Average Rating</p>
                        <div className="flex items-center gap-2">
                            <h3 className="text-3xl font-bold text-primary">4.9</h3>
                            <span className="material-symbols-outlined text-secondary" data-icon="star" >star</span>
                        </div>
                    </div>
                    <div className="bg-surface-container-lowest p-6 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.04)]">
                        <p className="text-label-md text-outline uppercase tracking-wider mb-1">New This Month</p>
                        <h3 className="text-3xl font-bold text-primary">+42</h3>
                    </div>
                </div>
                {/* <!-- Filter Bar --> */}
                <div className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_20px_40px_rgba(111,89,87,0.04)] border border-primary-container/20 flex flex-wrap gap-4 items-center mb-6">
                    <div className="flex-1 min-w-[200px] relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">search</span>
                        <input className="w-full bg-surface-container-low border-none rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary-container transition-all" placeholder="Search by name or content..." type="text" />
                    </div>
                    <div className="flex items-center gap-2">
                        <select className="bg-surface-container-low border-none rounded-lg py-2.5 pl-4 pr-10 text-sm focus:ring-2 focus:ring-primary-container transition-all text-on-surface-variant font-medium appearance-none cursor-pointer">
                            <option>All Services</option>
                            <option>Bridal Makeup</option>
                            <option>Hair Styling</option>
                            <option>Facial</option>
                            <option>Manicure</option>
                        </select>
                        <select className="bg-surface-container-low border-none rounded-lg py-2.5 pl-4 pr-10 text-sm focus:ring-2 focus:ring-primary-container transition-all text-on-surface-variant font-medium appearance-none cursor-pointer">
                            <option>All Ratings</option>
                            <option>5 Stars</option>
                            <option>4 Stars</option>
                            <option>3 Stars &amp; Below</option>
                        </select>
                        <select className="bg-surface-container-low border-none rounded-lg py-2.5 pl-4 pr-10 text-sm focus:ring-2 focus:ring-primary-container transition-all text-on-surface-variant font-medium appearance-none cursor-pointer">
                            <option>Status</option>
                            <option>Approved</option>
                            <option>Pending</option>
                        </select>
                        <button className="p-2.5 bg-primary-container/20 text-primary rounded-lg hover:bg-primary-container/40 transition-colors">
                            <span className="material-symbols-outlined" data-icon="filter_list">filter_list</span>
                        </button>
                    </div>
                </div>
                {/* <!-- Table Clean Cards --> */}
                <div className="bg-surface-container-lowest rounded-lg p-2 overflow-hidden shadow-[0_20px_40px_rgba(111,89,87,0.04)]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="border-b border-surface-container">
                                <tr className="text-label-md text-outline font-bold">
                                    <th className="px-6 py-4 whitespace-nowrap">CUSTOMER</th>
                                    <th className="px-6 py-4 whitespace-nowrap">SERVICE TYPE</th>
                                    <th className="px-6 py-4 whitespace-nowrap">RATING</th>
                                    <th className="px-6 py-4">COMMENT</th>
                                    <th className="px-6 py-4">PORTFOLIO</th>
                                    <th className="px-6 py-4 text-right">ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container">
                                {/* <!-- Row 1 --> */}
                                <tr className="group hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-6 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <img alt="Elena Rodriguez" className="w-10 h-10 rounded-full object-cover ring-2 ring-primary-container/30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0kDspIEKku-IC9iAA1F2Bkocj-jQs38xI4HpKISKXT-jjnF3671vSRDUJhlLYya-0e1ezP8qdM39SYdY2I5xp7bMSsosCCAMKZGk4VXS4qJ29_Sf1uJIxRhSzzbhbg5pzmdCKzuD-8Shw8bsBOWdmbiFTQos6_obxFTC6kU5x63S_ymaegOlPywfJDRqvaNhmBIhMIpjQSSSIrGBmP8gCg4RgHzbn702y56P1mV-cFL9FCRQNqHYqJprRjYnlRCaXnoLab4ELFQs" />
                                            <div>
                                                <p className="font-bold text-on-surface">Elena Rodriguez</p>
                                                <p className="text-[10px] text-outline uppercase tracking-tight">2 hours ago</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 whitespace-nowrap">
                                        <span className="px-3 py-1 bg-primary-container/30 text-primary rounded-full text-[11px] font-bold uppercase tracking-wider">Bridal Makeup</span>
                                    </td>
                                    <td className="px-6 py-6 whitespace-nowrap">
                                        <div className="flex text-secondary gap-0.5">
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <p className="text-sm text-on-surface-variant line-clamp-2 max-w-xs leading-relaxed">Exquisite bridal makeup. I felt like royalty on my special day. The attention to detail was beyond my expectations!</p>
                                    </td>
                                    <td className="px-6 py-6">
                                        <img alt="Makeup Portfolio" className="w-12 h-12 rounded-lg object-cover shadow-sm hover:scale-110 transition-transform cursor-pointer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiujAyn-1rErxD2hKQH8_KZc-jeULNQuT879_n5RH1GWZgjcMvrxQdtFb5X50z3ra-oQ8Ol-Z3jvsLToxB6L-Bh2GRGjzV7pfg52IhvGl-QWfLNJdSry7mZIEujYUYtqXr5Td_pGBXqB5bW2JD465nNjoJecO9MnpEwQ80_vTz-0u4iyjlzh8_ZtAUKgz-Qvzg8hGmDLKBmwb-LISzSp231uqDLLRp7iyJedcjG38wWKYCD_jONBLWO6HEYbKLnJUIxatVxpm5jhY" />
                                    </td>
                                    <td className="px-6 py-6 text-right">
                                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-outline hover:text-primary hover:bg-primary-container/20 rounded-lg transition-all"><span className="material-symbols-outlined text-lg" data-icon="edit">edit</span></button>
                                            <button className="p-2 text-outline hover:text-error hover:bg-error-container/20 rounded-lg transition-all"><span className="material-symbols-outlined text-lg" data-icon="delete">delete</span></button>
                                        </div>
                                    </td>
                                </tr>
                                {/* <!-- Row 2 --> */}
                                <tr className="group hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-6 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <img alt="Julian Thorne" className="w-10 h-10 rounded-full object-cover ring-2 ring-primary-container/30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgLbh9eJYz4bSAslnneYdANDY36kN7jCVDcH8QMeCHzfnUukau8VldMi4xd2WjimGFvvaasp8vYTATrPezehQ7xxa08VEMMtMoyqtNEO6K30SKy0KwGuNoG8oDFZ1uTkII13lHYxY_rHJLjMw7ijpF5j-aMFTi39MnTYr5KAWGuC54KwSbcyqZnJyFfdw2lxP3NWRn7Gjj86gJDb_3tO_uRjfAGa5XhHTc54Wv-2IpRe7p3-8I6ie69gJGpCaaRei7MsUh8Aun_NA" />
                                            <div>
                                                <p className="font-bold text-on-surface">Julian Thorne</p>
                                                <p className="text-[10px] text-outline uppercase tracking-tight">Yesterday</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 whitespace-nowrap">
                                        <span className="px-3 py-1 bg-surface-container-low text-on-surface-variant rounded-full text-[11px] font-bold uppercase tracking-wider">Hair Styling</span>
                                    </td>
                                    <td className="px-6 py-6 whitespace-nowrap">
                                        <div className="flex text-secondary gap-0.5">
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <p className="text-sm text-on-surface-variant line-clamp-2 max-w-xs leading-relaxed">Amazing hair styling. The stylist really understood what I wanted. Best fade I've had in the city.</p>
                                    </td>
                                    <td className="px-6 py-6">
                                        <img alt="Haircut Portfolio" className="w-12 h-12 rounded-lg object-cover shadow-sm hover:scale-110 transition-transform cursor-pointer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3xz4dQLHXZMTVG_afqjbS2G-UprQEOTbRM9bAdcvhXjppaG8RN6AwBanNP1xn9Q5Q9ziPFGUKgGzeugc_A1AQ0HNSvSBH2nChZIJtWt1VidD3GcQe5KTfiQyPUHPO8FZMydoyQr2U_jt1jo4ZtULZkVazPTrQ7fBx8gQYk2E_wmz9IkdBCRnVh1DBoHjo-uzVmRK8d0QTlLV3hW7d4KMoc33923zgdN-d_ZPmR0w8gDtpZwl2uZHzp02m9Edxv8lCTSQGJn1ESHI" />
                                    </td>
                                    <td className="px-6 py-6 text-right">
                                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-outline hover:text-primary hover:bg-primary-container/20 rounded-lg transition-all"><span className="material-symbols-outlined text-lg" data-icon="edit">edit</span></button>
                                            <button className="p-2 text-outline hover:text-error hover:bg-error-container/20 rounded-lg transition-all"><span className="material-symbols-outlined text-lg" data-icon="delete">delete</span></button>
                                        </div>
                                    </td>
                                </tr>
                                {/* <!-- Row 3 --> */}
                                <tr className="group hover:bg-surface-container-low transition-colors">
                                    <td className="px-6 py-6 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <img alt="Sophia Chen" className="w-10 h-10 rounded-full object-cover ring-2 ring-primary-container/30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiQ3EPcYc5ZOL-iwzdhqUXRGyjrf4ZfrBurnF4mME1gUQVyOMhLsM73wr9LloE5MpxzppAba1EA0Jm5kgdEyRl_Xl8rh8JJFZ-z9dFUrEFsiUFfyYPZ_h-_zQzcTgzXMUWbC1RYjSu_2Agd_KY_lc1ijfyinbjaTT9hy0EifMjrQ8U-2Js0uMpgrfbbeqTsGnT5-rFoYXbeWL1DrNMMw6aNXfIa5kFCzAjbMI3ctEzpuouhwZuGK9gN-Q7MdQxAmp-tpp0t-vv56Q" />
                                            <div>
                                                <p className="font-bold text-on-surface">Sophia Chen</p>
                                                <p className="text-[10px] text-outline uppercase tracking-tight">3 days ago</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 whitespace-nowrap">
                                        <span className="px-3 py-1 bg-primary-container/30 text-primary rounded-full text-[11px] font-bold uppercase tracking-wider">Facial Treatment</span>
                                    </td>
                                    <td className="px-6 py-6 whitespace-nowrap">
                                        <div className="flex text-secondary gap-0.5">
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                            <span className="material-symbols-outlined text-[16px]" data-icon="star" >star</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <p className="text-sm text-on-surface-variant line-clamp-2 max-w-xs leading-relaxed">The facial treatment was so relaxing. My skin has never looked better. Truly a sanctuary for beauty.</p>
                                    </td>
                                    <td className="px-6 py-6">
                                        <img alt="Spa Portfolio" className="w-12 h-12 rounded-lg object-cover shadow-sm hover:scale-110 transition-transform cursor-pointer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYxRZx6_YelbBPS5NnW9cKEhF2rVuaRtWkSfOsDSMQC5D2T2ajggd_fx7EuKkDz8qrvyjdBVPb8j7KtNuVJNMrC5C-fdRsUOaoTi1xE6mOSV8v_aGaC1FzvEkzW7QmFm_uk4v6BD7orApK5wyatHrCxIGiQWDJo70bz2vm-tE9gmyWf9xTve5QaIDMxUWhLGyKKARYBB4-iFmc7xCPLQVHE0Lw9L7DRRYB3HRqkSFnAXvyhIQGOwOuFW9CgpZI5nXHkMoznmLXihs" />
                                    </td>
                                    <td className="px-6 py-6 text-right">
                                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-outline hover:text-primary hover:bg-primary-container/20 rounded-lg transition-all"><span className="material-symbols-outlined text-lg" data-icon="edit">edit</span></button>
                                            <button className="p-2 text-outline hover:text-error hover:bg-error-container/20 rounded-lg transition-all"><span className="material-symbols-outlined text-lg" data-icon="delete">delete</span></button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="px-6 py-4 flex items-center justify-between border-t border-surface-container">
                        <p className="text-label-md text-outline font-medium">Showing 3 of 1,284 reviews</p>
                        <div className="flex gap-2">
                            <button className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center text-outline hover:bg-surface-container-low transition-colors"><span className="material-symbols-outlined text-sm" data-icon="chevron_left">chevron_left</span></button>
                            <button className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-bold shadow-sm shadow-primary/20">1</button>
                            <button className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center text-outline hover:bg-surface-container-low transition-colors text-xs font-bold">2</button>
                            <button className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center text-outline hover:bg-surface-container-low transition-colors"><span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span></button>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Add Form Sidebar (Right side) --> */}
            <div className="xl:col-span-1">
                <div className="sticky top-28 bg-surface-container-lowest p-8 rounded-lg shadow-[0_20px_40px_rgba(111,89,87,0.04)] border border-primary-container/20">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined" data-icon="add_circle">add_circle</span>
                        </div>
                        <h2 className="text-xl font-bold text-on-surface">Add New Review</h2>
                    </div>
                    <form className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-2">Customer Name</label>
                            <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-sm" placeholder="e.g. Isabella Swan" type="text" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-2">Service Category</label>
                            <select className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-sm appearance-none cursor-pointer">
                                <option>Select a service...</option>
                                <option>Bridal Makeup</option>
                                <option>Hair Styling</option>
                                <option>Facial</option>
                                <option>Manicure</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-2">Rating</label>
                            <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg">
                                <div className="flex text-secondary-container gap-1">
                                    <span className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform" data-icon="star" >star</span>
                                    <span className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform" data-icon="star" >star</span>
                                    <span className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform" data-icon="star" >star</span>
                                    <span className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform" data-icon="star" >star</span>
                                    <span className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform text-outline-variant" data-icon="star" >star</span>
                                </div>
                                <span className="text-sm font-bold text-primary">4/5</span>
                            </div>
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-2">Comment</label>
                            <textarea className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-sm resize-none" placeholder="Describe the customer experience..." rows={4}></textarea>
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-2">Review Image</label>
                            <div className="border-2 border-dashed border-outline-variant rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer group">
                                <span className="material-symbols-outlined text-4xl text-outline-variant group-hover:text-primary transition-colors mb-2" data-icon="add_a_photo">add_a_photo</span>
                                <p className="text-xs text-outline font-medium">Click to upload or drag and drop</p>
                                <p className="text-[10px] text-outline/60 mt-1">SVG, PNG, JPG (MAX. 800x400px)</p>
                            </div>
                        </div>
                        <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold shadow-lg shadow-primary/10 hover:shadow-primary/20 hover:-translate-y-0.5 transition-all active:scale-95" type="submit">
                            Save Review
                        </button>
                        <button className="w-full text-primary font-bold py-2 text-sm hover:underline" type="button">
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </>)
}