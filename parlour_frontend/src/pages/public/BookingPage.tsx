export default function BookingPage() {
    return (<>
        {/* Hero Section */}
        <section className="relative px-8 pt-16 pb-12 max-w-7xl mx-auto text-center">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary-fixed/30 blur-[100px] rounded-full -z-10"></div>
            <span className="inline-block text-secondary font-medium tracking-[0.2em] uppercase text-xs mb-4">The Art of Self-Care</span>
            <h1 className="text-5xl md:text-7xl font-serif text-primary mb-6 tracking-tight">Schedule Your Radiance</h1>
            <p className="max-w-2xl mx-auto text-on-surface-variant text-lg leading-relaxed">
                Step into a sanctuary of beauty and grace. Choose your preferred time and treatment, and let our artisans curate an experience tailored just for you.
            </p>
        </section>
        {/* Main Content Grid */}
        <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Booking Form Container */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-12 rounded-xl shadow-2xl shadow-primary/5">
                <form className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-on-surface-variant px-1">Full Name</label>
                            <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-on-surface" placeholder="e.g. Julianne Moore" type="text" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-on-surface-variant px-1">Phone Number</label>
                            <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-on-surface" placeholder="+1 (555) 000-0000" type="tel" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-on-surface-variant px-1">Select Service</label>
                        <select className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-on-surface appearance-none">
                            <option>Signature Bridal Makeup</option>
                            <option>Aura Glow Facial</option>
                            <option>Silk Threading &amp; Brow Shaping</option>
                            <option>Luxe Manicure &amp; Pedicure</option>
                            <option>Hair Styling &amp; Transformation</option>
                        </select>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-on-surface-variant px-1">Preferred Date</label>
                            <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-on-surface" type="date" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-on-surface-variant px-1">Preferred Time</label>
                            <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-on-surface" type="time" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-on-surface-variant px-1">Special Notes (Optional)</label>
                        <textarea className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-on-surface resize-none" placeholder="Any specific requirements or allergies we should know about?" rows={4}></textarea>
                    </div>
                    <button className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-5 rounded-full font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all" type="submit">
                        Confirm Appointment
                    </button>
                </form>
            </div>
            {/* Sidebar Info */}
            <div className="lg:col-span-5 space-y-8">
                {/* WhatsApp Quick Booking */}
                <div className="bg-secondary-container/20 p-8 rounded-xl border border-secondary/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-6xl text-secondary">chat</span>
                    </div>
                    <h3 className="text-2xl font-serif text-secondary mb-4">WhatsApp Quick Booking</h3>
                    <p className="text-on-surface-variant mb-6 leading-relaxed">
                        Prefer a faster way? Message our concierge directly on WhatsApp for instant availability checks and booking.
                    </p>
                    <a className="inline-flex items-center gap-3 bg-secondary text-on-secondary px-8 py-4 rounded-full font-semibold shadow-lg shadow-secondary/20 hover:bg-on-secondary-fixed-variant transition-colors" href="#">
                        <span className="material-symbols-outlined">forum</span>
                        Chat with Us Now
                    </a>
                </div>
                {/* Visit Details Card */}
                <div className="bg-surface-container-high p-8 rounded-xl space-y-8">
                    <div className="flex gap-6">
                        <div className="w-12 h-12 bg-surface-container-lowest rounded-full flex items-center justify-center shrink-0 shadow-sm">
                            <span className="material-symbols-outlined text-primary">location_on</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-primary mb-1">Our Location</h4>
                            <p className="text-on-surface-variant text-sm">Aura Heights, 4th Floor<br />Ethereal Plaza, Jasmine Street<br />New Delhi, India</p>
                            <button className="mt-3 text-primary text-xs font-bold uppercase tracking-wider flex items-center gap-1 hover:underline">
                                Get Directions <span className="material-symbols-outlined text-xs">arrow_outward</span>
                            </button>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="w-12 h-12 bg-surface-container-lowest rounded-full flex items-center justify-center shrink-0 shadow-sm">
                            <span className="material-symbols-outlined text-primary">schedule</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-primary mb-1">Salon Hours</h4>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-on-surface-variant">
                                <span>Mon - Fri</span>
                                <span className="text-right">09:00 - 20:00</span>
                                <span>Saturday</span>
                                <span className="text-right">10:00 - 18:00</span>
                                <span className="text-secondary font-medium">Sunday</span>
                                <span className="text-right text-secondary font-medium italic">Closed</span>
                            </div>
                        </div>
                    </div>
                    {/* Map/Visual Decoration */}
                    <div className="w-full h-48 rounded-lg overflow-hidden relative">
                        <img alt="Map placeholder" className="w-full h-full object-cover grayscale opacity-50" data-alt="abstract stylized aerial map view of an urban neighborhood with soft beige and cream tones for architectural minimal aesthetic" data-location="New Delhi" src="https://lh3.googleusercontent.com/aida-public/AB6AXuByWVcFnXoXY7VDcg4XHss3Aa08NE1h5ayRyrYdu_prXQVq7JCv6AD3j8pOlCwvzzzHBjjRrUUgDCblx9YqWU9-IKsaNDt-fQLP1kBusraVigyCpq7BuBJNFf-YJyoYzYR6PNvxb1FM5RjjvYL4tz7jjylSn9cpQ4d0KwOXLuyqp1ykgYChuS-DD9TkNq-HBvIKQ1RERGWxivCWQKuQoq3sEx0caSAesXTDUOgeSWworRK44_SC6whFvkqN7jeS0pDzMwhNaZw74Pc" />
                        <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                            <div className="bg-surface-container-lowest p-3 rounded-full shadow-lg">
                                <span className="material-symbols-outlined text-primary" >location_on</span>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Testimony/Aura Luxe Quote */}
                <div className="text-center p-8">
                    <span className="material-symbols-outlined text-secondary/30 text-4xl mb-4">format_quote</span>
                    <p className="italic font-serif text-lg text-on-surface-variant leading-relaxed">
                        "Beauty begins the moment you decide to be yourself."
                    </p>
                    <div className="mt-4 w-12 h-px bg-secondary/30 mx-auto"></div>
                </div>
            </div>
        </section>
    </>)
}