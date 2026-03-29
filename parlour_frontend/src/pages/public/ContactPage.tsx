export default function ContactPage() {
    return (<>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-8 mb-24">
            <div className="flex flex-col md:flex-row items-end gap-8 mb-16">
                <div className="flex-1">
                    <span className="text-primary font-label text-sm uppercase tracking-[0.3em] block mb-4">Connect with Our Experts</span>
                    <h1 className="text-5xl md:text-7xl font-headline text-on-surface leading-tight tracking-tight">
                        Experience the Art of <br />
                        <span className="italic text-primary">Self-Care.</span>
                    </h1>
                </div>
                <div className="hidden md:block w-48 h-48 rounded-xl overflow-hidden shadow-2xl rotate-3">
                    <img className="w-full h-full object-cover" data-alt="Close up of a luxury spa treatment with soft pink rose petals and aromatic oils in a minimalist aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuActwEL0ePhIz5sYtipYGgylVvgRkbSVHFSwmlbnc9yOfJKrlEMb5hT7XJtKlmEEUoFMJnuF-D2SJhW8J_7DMMukkGbLe9ASehd_t-2K02dzXs8GMpZ3scHINjp54IF0P2Qpci9zafEfsLmvqysZAQee2CQvBH266wc1l0s022bK34XTPltA6fyldltAIWZcUKsZXHYfJW8D0jjq4xLl0YvfgfHqMvPCYJEWN0CSQtTrqK5R_tz9eDrKk1eNus2AuyxOJ5OhsdQhYw" />
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Contact Info Panel */}
                <div className="lg:col-span-5 space-y-12">
                    <div className="bg-surface-container-low p-12 rounded-xl relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
                        <div className="space-y-10 relative z-10">
                            <div className="flex gap-6 items-start">
                                <div className="bg-white p-4 rounded-full shadow-sm">
                                    <span className="material-symbols-outlined text-primary" data-icon="location_on">location_on</span>
                                </div>
                                <div>
                                    <h3 className="font-headline text-xl mb-2">The Atelier</h3>
                                    <p className="text-on-surface-variant font-light leading-relaxed">
                                        123 Elegance Boulevard, Suite 400,<br />
                                        Parisian District, New York, NY 10001
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start">
                                <div className="bg-white p-4 rounded-full shadow-sm">
                                    <span className="material-symbols-outlined text-primary" data-icon="call">call</span>
                                </div>
                                <div>
                                    <h3 className="font-headline text-xl mb-2">Speak with Us</h3>
                                    <p className="text-on-surface-variant font-light">+1 (234) 567-8900</p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start">
                                <div className="bg-white p-4 rounded-full shadow-sm">
                                    <span className="material-symbols-outlined text-primary" data-icon="mail">mail</span>
                                </div>
                                <div>
                                    <h3 className="font-headline text-xl mb-2">General Inquiry</h3>
                                    <p className="text-on-surface-variant font-light">hello@etherealatelier.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-16 pt-10 border-t border-primary/10">
                            <h4 className="font-label text-xs uppercase tracking-widest text-primary mb-6">Follow Our Journey</h4>
                            <div className="flex items-center gap-6">
                                <a className="w-10 h-10 flex items-center justify-center rounded-full bg-white hover:bg-primary-container transition-colors shadow-sm" href="#">
                                    <span className="material-symbols-outlined text-on-surface-variant text-lg" data-icon="photo_camera">photo_camera</span>
                                </a>
                                <a className="w-10 h-10 flex items-center justify-center rounded-full bg-white hover:bg-primary-container transition-colors shadow-sm" href="#">
                                    <span className="material-symbols-outlined text-on-surface-variant text-lg" data-icon="push_pin">push_pin</span>
                                </a>
                                <a className="flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 rounded-full hover:shadow-lg transition-all text-sm font-medium" href="#">
                                    <span className="material-symbols-outlined" data-icon="chat" >chat</span>
                                    WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Form Panel */}
                <div className="lg:col-span-7">
                    <div className="bg-surface-container-lowest p-8 md:p-12 rounded-xl shadow-sm border border-outline-variant/10">
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant ml-2">Full Name</label>
                                    <input className="w-full bg-surface-container-low border-none rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-stone-300" placeholder="Gigi Hadid" type="text" />
                                </div>
                                <div className="space-y-2">
                                    <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant ml-2">Email Address</label>
                                    <input className="w-full bg-surface-container-low border-none rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-stone-300" placeholder="gigi@example.com" type="email" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant ml-2">Subject</label>
                                <div className="relative">
                                    <select className="w-full bg-surface-container-low border-none rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer">
                                        <option>Bridal Consultation</option>
                                        <option>Training Enrollment</option>
                                        <option>General Inquiry</option>
                                    </select>
                                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400" data-icon="expand_more">expand_more</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant ml-2">How can we help you?</label>
                                <textarea className="w-full bg-surface-container-low border-none rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-stone-300 resize-none" placeholder="Tell us about your requirements..." rows={5}></textarea>
                            </div>
                            <button className="w-full bg-primary text-white py-5 rounded-full font-label text-sm uppercase tracking-widest hover:bg-primary-fixed-variant transition-all flex items-center justify-center gap-3" type="submit">
                                Send Message
                                <span className="material-symbols-outlined text-lg" data-icon="arrow_forward">arrow_forward</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto px-8 mb-32">
            <div className="text-center mb-16">
                <span className="text-primary font-label text-xs uppercase tracking-[0.4em] block mb-4">Inquiries &amp; Details</span>
                <h2 className="text-4xl md:text-5xl font-headline text-on-surface mb-6">Frequently Asked <span className="italic">Questions</span></h2>
                <div className="w-24 h-px bg-primary/20 mx-auto"></div>
            </div>
            <div className="space-y-4">
                {/* FAQ Item 1 */}
                <div className="accordion-item group bg-surface-container-lowest border border-outline-variant/10 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md" tabIndex={0}>
                    <div className="px-8 py-6 flex justify-between items-center cursor-pointer select-none">
                        <h3 className="font-headline text-lg text-on-surface">How to book bridal makeup?</h3>
                        <span className="accordion-icon material-symbols-outlined text-primary transition-transform duration-300" data-icon="expand_more">expand_more</span>
                    </div>
                    <div className="accordion-content px-8">
                        <p className="text-on-surface-variant font-light leading-relaxed">
                            For the most seamless experience, we recommend booking through our digital inquiry form above or via WhatsApp. Our bridal concierge will then schedule a bespoke consultation to discuss your vision and trial dates.
                        </p>
                    </div>
                </div>
                {/* FAQ Item 2 */}
                <div className="accordion-item group bg-surface-container-lowest border border-outline-variant/10 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md" tabIndex={0}>
                    <div className="px-8 py-6 flex justify-between items-center cursor-pointer select-none">
                        <h3 className="font-headline text-lg text-on-surface">Do you provide home service?</h3>
                        <span className="accordion-icon material-symbols-outlined text-primary transition-transform duration-300" data-icon="expand_more">expand_more</span>
                    </div>
                    <div className="accordion-content px-8">
                        <p className="text-on-surface-variant font-light leading-relaxed">
                            Indeed. We offer exclusive luxury on-site services for bridal parties and high-profile events. Our team brings the signature Aura Luxe experience to your location, ensuring comfort and elegance on your special day.
                        </p>
                    </div>
                </div>
                {/* FAQ Item 3 */}
                <div className="accordion-item group bg-surface-container-lowest border border-outline-variant/10 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md" tabIndex={0}>
                    <div className="px-8 py-6 flex justify-between items-center cursor-pointner select-none">
                        <h3 className="font-headline text-lg text-on-surface">What is bridal package price?</h3>
                        <span className="accordion-icon material-symbols-outlined text-primary transition-transform duration-300" data-icon="expand_more">expand_more</span>
                    </div>
                    <div className="accordion-content px-8">
                        <p className="text-on-surface-variant font-light leading-relaxed">
                            Our bridal tiers start at a base premium rate which can be viewed on our Services page. For detailed customization or destination weddings, please reach out for a tailored quote that meets your unique requirements.
                        </p>
                    </div>
                </div>
                {/* FAQ Item 4 */}
                <div className="accordion-item group bg-surface-container-lowest border border-outline-variant/10 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md" tabIndex={0}>
                    <div className="px-8 py-6 flex justify-between items-center cursor-pointer select-none">
                        <h3 className="font-headline text-lg text-on-surface">Do you provide certificate?</h3>
                        <span className="accordion-icon material-symbols-outlined text-primary transition-transform duration-300" data-icon="expand_more">expand_more</span>
                    </div>
                    <div className="accordion-content px-8">
                        <p className="text-on-surface-variant font-light leading-relaxed">
                            Excellence is our standard. All professional courses at the Aura Luxe Academy include a prestigious certification upon successful completion, validating your expertise in high-end artistry and luxury service.
                        </p>
                    </div>
                </div>
                {/* FAQ Item 5 */}
                <div className="accordion-item group bg-surface-container-lowest border border-outline-variant/10 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md" tabIndex={0}>
                    <div className="px-8 py-6 flex justify-between items-center cursor-pointer select-none">
                        <h3 className="font-headline text-lg text-on-surface">How to join training?</h3>
                        <span className="accordion-icon material-symbols-outlined text-primary transition-transform duration-300" data-icon="expand_more">expand_more</span>
                    </div>
                    <div className="accordion-content px-8">
                        <p className="text-on-surface-variant font-light leading-relaxed">
                            Aspiring artists are invited to apply through the dedicated admission form on our Training Center page. Once submitted, our academic dean will review your application and contact you for an interview.
                        </p>
                    </div>
                </div>
            </div>
        </section>
        {/* Map Section */}
        <section className="max-w-7xl mx-auto px-8 mb-20">
            <div className="relative h-[500px] w-full rounded-xl overflow-hidden group">
                <div className="absolute inset-0 bg-stone-200 flex items-center justify-center grayscale transition-all duration-700 group-hover:grayscale-0">
                    {/* Map Placeholder Image */}
                    <img className="w-full h-full object-cover" data-alt="Minimalist architectural city map of New York with elegant muted tones and clean lines" data-location="New York City" src="https://lh3.googleusercontent.com/aida-public/AB6AXuByxaAWodolGt8uWgv1AECqaAitXR7h4zXkuvyzYeJazxm3x0EBfnzsEUMVR3DV_ZSNtWxx4XZnW9b3X-y_y4mQPwQVZyC0mqyO-Bu7-q4qdft0XEDzJVVwtqZUvSnqeYOrEt2MiUy2t8jzUtowmeewY3Lix8PsR_tZkxrA6e3JlIIam8wGlZZhzxb24HZlwnCgMH061Fmnn3TxaMLMoCq1q8CZ3AgQuLwxBpd3zMiyCk4SVPhDrsWcXrIEa0GNUviRZKe82CkHeDA" />
                    {/* Interactive Pin Overlay */}
                    <div className="absolute z-10 flex flex-col items-center">
                        <div className="bg-white/90 backdrop-blur-md px-6 py-4 rounded-xl shadow-2xl mb-4 border border-primary/20">
                            <p className="font-headline text-rose-900 text-sm">Aura Luxe Atelier</p>
                            <p className="text-[10px] uppercase tracking-widest text-stone-500 mt-1">Visit Our Flagship</p>
                        </div>
                        <div className="w-6 h-6 bg-primary rounded-full border-4 border-white shadow-lg animate-pulse"></div>
                    </div>
                </div>
                {/* Bottom Gradient Shade */}
                <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-surface to-transparent pointer-events-none"></div>
            </div>
        </section>
    </>)
}