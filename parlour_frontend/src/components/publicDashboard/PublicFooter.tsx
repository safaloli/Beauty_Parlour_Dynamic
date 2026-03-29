export default function PublicFooter() {
    return (<>
        <footer className="bg-stone-50 pt-16 pb-8 border-t border-primary-container/30">
            <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
                <div className="col-span-1 md:col-span-1">
                    <div className="font-noto-serif text-2xl italic text-primary mb-4">Ethereal Atelier</div>
                    <p className="text-sm leading-relaxed text-stone-500 max-w-xs font-body">New Jashmine Beauty Parlour &amp; Training Center. Elevating beauty through precision and education.</p>
                </div>
                <div>
                    <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-xs">Services</h4>
                    <ul className="space-y-4 text-sm text-stone-500 font-body">
                        <li><a className="hover:text-primary transition-colors" href="#">Bridal Makeup</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Hair Treatments</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Skin Care</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Global Styling</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-xs">Academy</h4>
                    <ul className="space-y-4 text-sm text-stone-500 font-body">
                        <li><a className="hover:text-primary transition-colors" href="#">Basic Course</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Advance Diploma</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Makeup Masterclass</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Admissions</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-xs">Connect</h4>
                    <div className="flex space-x-4 mb-6">
                        <span className="material-symbols-outlined text-stone-400 hover:text-primary cursor-pointer transition-colors">public</span>
                        <span className="material-symbols-outlined text-stone-400 hover:text-primary cursor-pointer transition-colors">person</span>
                        <span className="material-symbols-outlined text-stone-400 hover:text-primary cursor-pointer transition-colors">favorite</span>
                    </div>
                    <div className="mt-4 flex">
                        <input className="bg-white border-primary-container rounded-l-full px-4 text-sm w-full focus:ring-1 focus:ring-primary/20" placeholder="Email for tips" type="email" />
                        <button className="bg-primary text-white px-4 py-2 rounded-r-full hover:bg-primary/90">Join</button>
                    </div>
                </div>
            </div>
            <div className="mt-16 pt-8 border-t border-stone-200 text-center">
                <p className="text-sm text-stone-400 font-body">© {new Date().getFullYear()} New Jashmine Beauty Parlour &amp; Academy. All Rights Reserved.</p>
            </div>
        </footer>
    </>)
}