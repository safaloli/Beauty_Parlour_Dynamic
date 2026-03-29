export default function BridalPage() {
    return (<>
        {/* Bridal Hero Section */}
        <section className="relative min-h-[921px] flex items-center overflow-hidden px-8">
            <div className="absolute inset-0 z-0">
                <img className="w-full h-full object-cover" data-alt="Stunning close-up of a bride with ethereal makeup, soft glowing skin, gold jewelry, and delicate hair accessories in a sun-drenched studio setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWYyom2V0yx0efNSCpan0RgEocgXWFv5WoCAVrE7rwsWUEnlZ-C_WslwynhjO4qrpa1NrZHd6Q1UON_v69A2eSD7fgkrtHn73eE6iavZzcQIquAiW7NRoVlGhLjLcTs3y-SKX0rcOrn87l_Ur5-vcbZHYATXYGAoLXbq7YfekNOv0N5GSWKMZKLx0LFjVv3VmlbXqcmbGANyhERB3SoXSHARbU_apo_wa4hgn6heY36bHd9sVBC4S5PjDkidL_XCItxSSwaVVeFaw" />
                <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent"></div>
            </div>
            <div className="relative z-10 max-w-2xl">
                <span className="inline-block px-4 py-1 mb-6 rounded-full bg-primary-container text-on-primary-fixed-variant text-xs font-semibold tracking-widest uppercase">New Jashmine Beauty Parlour</span>
                <h1 className="font-headline text-6xl md:text-8xl text-on-surface leading-tight mb-6 tracking-tight">Bridal Makeup Services</h1>
                <p className="text-xl text-on-surface-variant font-light max-w-lg mb-10 leading-relaxed">
                    Timeless elegance for your special day. We curate bespoke looks that celebrate your unique beauty, ensuring you glow from within as you walk down the aisle.
                </p>
                <div className="flex gap-4">
                    <a className="bg-primary text-on-primary px-8 py-4 rounded-full font-semibold editorial-shadow hover:translate-y-[-2px] transition-transform" href="#booking">Reserve Your Date</a>
                    <a className="bg-surface-container-high text-on-surface px-8 py-4 rounded-full font-semibold hover:bg-surface-container-highest transition-colors" href="#packages">View Packages</a>
                </div>
            </div>
        </section>
        {/* Bridal Packages Section */}
        <section className="py-32 px-8 bg-surface-container-low" id="packages">
            <div className="max-w-7xl mx-auto text-center mb-20">
                <h2 className="font-headline text-5xl text-on-surface mb-4">Our Bridal Packages</h2>
                <p className="text-on-surface-variant max-w-xl mx-auto font-light">Meticulously crafted experiences designed to pamper and prepare you for your most memorable moments.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {/* classNameic Bride */}
                <div className="bg-surface-container-lowest p-10 rounded-xl editorial-shadow border border-primary/5 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center mb-8">
                        <span className="material-symbols-outlined text-on-primary-container" >face</span>
                    </div>
                    <h3 className="font-headline text-2xl text-on-surface mb-2">classNameic Bride</h3>
                    <p className="text-on-surface-variant mb-8 text-sm italic">Essential elegance for the modern minimalist.</p>
                    <div className="text-3xl font-headline text-primary mb-8">$450</div>
                    <ul className="space-y-4 mb-12 text-left w-full text-on-surface-variant">
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Professional HD Makeup</li>
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Bridal Hair Styling</li>
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Saree or Veil Draping</li>
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Long-stay Setting</li>
                    </ul>
                    <button className="mt-auto w-full py-4 rounded-full bg-surface-container-high text-on-surface font-semibold hover:bg-primary hover:text-on-primary transition-all duration-300">Choose classNameic</button>
                </div>
                {/* Royal Bride */}
                <div className="bg-surface-container-lowest p-10 rounded-xl editorial-shadow scale-105 border-2 border-secondary/20 relative flex flex-col items-center text-center">
                    <div className="absolute -top-4 bg-secondary text-on-secondary px-6 py-1 rounded-full text-xs font-bold tracking-widest uppercase">Most Preferred</div>
                    <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center mb-8">
                        <span className="material-symbols-outlined text-on-secondary-container" >star</span>
                    </div>
                    <h3 className="font-headline text-2xl text-on-surface mb-2">Royal Bride</h3>
                    <p className="text-on-surface-variant mb-8 text-sm italic">Premium artistry with meticulous attention to detail.</p>
                    <div className="text-3xl font-headline text-primary mb-8">$750</div>
                    <ul className="space-y-4 mb-12 text-left w-full text-on-surface-variant">
                        <li className="flex items-center gap-3 font-medium text-on-surface"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Luxury Airbrush Makeup</li>
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Intricate Hair Design</li>
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Accessory Placement</li>
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> False Lashes &amp; Extensions</li>
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Luxury Skincare Prep</li>
                    </ul>
                    <button className="mt-auto w-full py-4 rounded-full bg-primary text-on-primary font-semibold shadow-lg shadow-primary/20 hover:opacity-90 transition-all duration-300">Choose Royal</button>
                </div>
                {/* Signature Bride */}
                <div className="bg-surface-container-lowest p-10 rounded-xl editorial-shadow border border-primary/5 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center mb-8">
                        <span className="material-symbols-outlined text-on-primary-container" >diamond</span>
                    </div>
                    <h3 className="font-headline text-2xl text-on-surface mb-2">Signature Bride</h3>
                    <p className="text-on-surface-variant mb-8 text-sm italic">The ultimate couture experience for the elite bride.</p>
                    <div className="text-3xl font-headline text-primary mb-8">$1,200</div>
                    <ul className="space-y-4 mb-12 text-left w-full text-on-surface-variant">
                        <li className="flex items-center gap-3 font-medium text-on-surface"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Complimentary Trial Session</li>
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> On-site Artist Presence</li>
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Bespoke Hair Ornaments</li>
                        <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Full Body Glow Ritual</li>
                    </ul>
                    <button className="mt-auto w-full py-4 rounded-full bg-surface-container-high text-on-surface font-semibold hover:bg-primary hover:text-on-primary transition-all duration-300">Choose Signature</button>
                </div>
            </div>
        </section>
        {/* Bridal Gallery Section */}
        <section className="py-32 px-8 bg-surface overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                <div className="max-w-lg">
                    <h2 className="font-headline text-5xl text-on-surface mb-6">Bridal Lookbook</h2>
                    <p className="text-on-surface-variant font-light">Explore our curated gallery of real brides, showcasing the versatility of our artistry across various cultural and modern styles.</p>
                </div>
                <div className="flex gap-4">
                    <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"><span className="material-symbols-outlined">arrow_back</span></button>
                    <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"><span className="material-symbols-outlined">arrow_forward</span></button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-screen-2xl mx-auto">
                <div className="md:col-span-2 group relative overflow-hidden rounded-xl h-[600px]">
                    <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Traditional Indian bride with intricate gold jewelry, red bridal wear, and deep kohl eyes with heavy lash styling" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYdgU0nT-xVPRk3JpWNn_5W2ePhYSCjd7J1aDmpU7fg5-bBT7Zm91ucfvSM1uK7BmZEohNHSGHL1_LFeiZC_aRhB1HGhAZWu0jIyvhshh1OsyJXuK2jrZpxWMkgrhKJv01YtbS0om37UmA4tDgvKT6uNMxN4tzTmAIU5UopEtEECbwRwrRlsigmydYSg6-VGuykFtZpxdvlcwP86_HOl8zW4ywxh3jtiihw0pjHkdp-9IWnO81_Wv541if2b9VxKS3zSfHSNDmEj8" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                        <div>
                            <span className="text-white/80 text-xs uppercase tracking-widest font-bold">Traditional Elegance</span>
                            <h4 className="text-white text-2xl font-headline mt-1">Heritage Royal Look</h4>
                        </div>
                    </div>
                </div>
                <div className="group relative overflow-hidden rounded-xl h-[600px]">
                    <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Modern minimalist bride with soft nude makeup, sleek low bun, and elegant silk white gown in a marble hallway" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM1uaO1_fSYBBZKvNED7hZJfV2dXmwYx5OXD1PgZoS34XAuNpetvfcLf8TPPl3Z7NcKUS5QwwWlpjbqxcGhp2vdvr5UN-6dtnf6BgiH2aUi98HCRr-TaTJA79ZTh8dn3W2Kc6bELsq6owhEtBhKCgs4NSjFup2RtU08dG8VoyEPfVZHtobGtvohZWDnptvFHWvs6xUmog-x1GyBzpdQ8o-4Gfo5YGbIRK8DPEMicsZLF467CuJi9c3xS7cUk9ORUl7fCqxE1yfrCo" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                        <div>
                            <span className="text-white/80 text-xs uppercase tracking-widest font-bold">Modern Chic</span>
                            <h4 className="text-white text-2xl font-headline mt-1">Minimalist Glow</h4>
                        </div>
                    </div>
                </div>
                <div className="group relative overflow-hidden rounded-xl h-[600px]">
                    <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Reception style bride with dramatic smokey eyes, glitter accents, and voluminous wavy hair with a diamond tiara" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMPhwzIWuH7xiCq_HUMGNHn3qvQrQXrBWoznypU-jICX_1zZPxTlwG3AYGjFtBO6P8xnHceddUkgpL_TtZKOphMuZdFp5yaz1Sj2Cd08xAWm1fUX0Z5X_Y4QvRmnXUexwhXWJfR5JjCyEBGw0aTNojsTKgtZPlQNIkuLnkGnP1J5Ebi4GgWInjx5_tLID1Vd4XA7QGJiYnD4l00dJAlT95QpHYgqCGgfu5PD2GYTbj8JLYMUIjujlq2bwffl8g8M05rlXhlY2YZho" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                        <div>
                            <span className="text-white/80 text-xs uppercase tracking-widest font-bold">Reception Glamour</span>
                            <h4 className="text-white text-2xl font-headline mt-1">Nightfall Sparkle</h4>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* Bridal Booking Section */}
        <section className="py-32 px-8 bg-surface-container-low relative" id="booking">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
                <div className="lg:w-1/2">
                    <h2 className="font-headline text-5xl text-on-surface mb-8">Begin Your Journey</h2>
                    <p className="text-on-surface-variant mb-12 text-lg font-light leading-relaxed">
                        Secure your date with New Jashmine Beauty Parlour. Our lead artists are often booked 6-12 months in advance. Reach out today to schedule your consultation and trial session.
                    </p>
                    <div className="space-y-8">
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-primary">location_on</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-on-surface">The Atelier Location</h4>
                                <p className="text-on-surface-variant">123 Luxury Row, Marble District, NY 10012</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-primary">schedule</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-on-surface">Consultation Hours</h4>
                                <p className="text-on-surface-variant">Tue – Sun: 10:00 AM – 7:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="lg:w-1/2 w-full">
                    <form className="bg-surface-container-lowest p-10 rounded-xl editorial-shadow space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-bold text-on-surface-variant">Name</label>
                                <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Your Full Name" type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-bold text-on-surface-variant">Phone</label>
                                <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all" placeholder="+1 (555) 000-0000" type="tel" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest font-bold text-on-surface-variant">Wedding Date</label>
                            <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all" type="date" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest font-bold text-on-surface-variant">Message</label>
                            <textarea className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Tell us about your wedding theme and any specific requirements..." rows="4"></textarea>
                        </div>
                        <button className="w-full py-5 rounded-full bg-primary text-on-primary font-bold tracking-wide shadow-xl shadow-primary/30 hover:translate-y-[-2px] active:scale-95 transition-all" type="submit">Book Your Session</button>
                    </form>
                </div>
            </div>
        </section>
    </>)
}