export default function HomePage() {
    return (<>
        {/*  Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img alt="Luxury Bridal Makeup" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlFVkANYogIfWen9bDpqUw3F_AgkFljRV4NlV6r2abe0n-lXcLd_1rGeNyGEWzi3lqxLEWMMsHU_RzESYTj1DYmjwyeJC9_6G8LFKZxQarJsefVCouYIGta9fRRS7yUodqbmEztmvDyvC6HYeIgTnf4HGLwgGi45boxd9ydlhYzvBVASrs1lU24Bq7VYS9Wy0pt724Xqa7KCg1ncoDB9AzJ2LfxbuzBzBhnrXr6hR0tOjuiAgYEf6mD1HJrFXhHRbZXLZLL4ZIur0" />
                <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent"></div>
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
                <div className="max-w-2xl">
                    <span className="inline-block text-primary font-bold tracking-widest text-xs uppercase mb-4 font-body">Est. 2009 • Premium Beauty Artistry</span>
                    <h1 className="font-headline text-5xl md:text-7xl text-on-surface leading-tight mb-6">
                        New Jashmine <span className="italic text-primary">Beauty Parlour</span> &amp; Training Center
                    </h1>
                    <p className="text-lg text-stone-700 mb-8 font-body max-w-lg leading-relaxed">
                        Professional Bridal Makeup, Hair, Skin and Training. Elevating your natural elegance with editorial precision.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <button className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg editorial-shadow hover:scale-105 transition-transform">
                            Book Appointment
                        </button>
                        <a className="flex items-center gap-3 bg-white text-primary border border-primary-container px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-container/20 transition-colors" href="https://wa.me/yournumber">
                            <span className="material-symbols-outlined">chat</span>
                            WhatsApp Us
                        </a>
                    </div>
                </div>
            </div>
        </section>
        {/*  Signature Services Section */}
        <section className="py-24 bg-white" id="services">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-24">
                    <span className="text-accent-gold font-bold tracking-[0.3em] text-xs uppercase mb-4 block">Excellence in Artistry</span>
                    <h2 className="font-headline text-5xl md:text-6xl text-on-surface mb-6">Signature Services</h2>
                    <div className="h-1 w-20 bg-primary-container mx-auto"></div>
                </div>
                <div className="space-y-32">
                    {/*  Bridal Makeup */}
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="w-full lg:w-1/2">
                            <div className="relative group">
                                <div className="absolute -inset-4 bg-primary-container/20 rounded-xl -rotate-2"></div>
                                <img alt="Bridal Makeup" className="relative w-full aspect-[4/5] object-cover rounded-xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_a95bl9E9dAXrDNchFk4pMkhpMu0JZ05-sm9fWlukZmjYQ80ksEOZBUiSajS6_Z2ePE924L_q0XQTBBgkGaOTU39kRH21I6ftH4aEiq6k4B1U0xs_PYNCU-aKCdkED5TtMdC9nddJMse2HM8Pu3I-dcrjOgGNFfEJ0Vztcf6EDWWT2BaymMNf4W828b5QBy7Oi0SL-AqF9zvOvFrIhvgFsnO1JY6VnjK6TIN4v6mwxcssgfNJeB6lSp7QSvlVWo2iKrwQpuTOXc0" />
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 lg:pl-12">
                            <span className="material-symbols-outlined text-accent-gold text-5xl mb-6">auto_fix_high</span>
                            <h3 className="font-headline text-4xl mb-6 italic">Bridal Makeup</h3>
                            <p className="text-stone-600 text-lg leading-relaxed mb-8 font-light">
                                Our signature bridal service is more than just makeup; it's a curated experience designed to reveal your most radiant self. We blend traditional heritage with modern editorial techniques.
                            </p>
                            <a className="inline-flex items-center gap-2 text-primary font-bold border-b-2 border-primary-container pb-1 hover:border-accent-gold transition-colors" href="#">
                                Explore the Collection <span className="material-symbols-outlined">trending_flat</span>
                            </a>
                        </div>
                    </div>
                    {/*  Party Makeup */}
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                        <div className="w-full lg:w-1/2">
                            <div className="relative group">
                                <div className="absolute -inset-4 bg-primary-container/20 rounded-xl rotate-2"></div>
                                <img alt="Party Makeup" className="relative w-full aspect-[4/5] object-cover rounded-xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKpbCoJfNoWtR5mZbzVP7fvg71TNUosXvg4tf9kzJqVWtavPiQcB3xzpriNk_JICLzBZDnpbQ87hN8KimCFvA7QXI7rYVoPPTJ9tZ2sYQhgITpbArpeDNeQm51q3tLCuyakbb_qpkNhSsjB8huu35tKsUj1tWkCZudkyuXkrqLWTJ67d8TCUZcZaYjfccHrhNC2a3iFKc4yX_imh3MQxRRx6_jrTCmkLBJRgCJg5_VxCvtZBizWwI5UG5BA2wdNToJDG_CHBRWNfc" />
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 lg:pr-12">
                            <span className="material-symbols-outlined text-accent-gold text-5xl mb-6">celebration</span>
                            <h3 className="font-headline text-4xl mb-6 italic">Party Makeup</h3>
                            <p className="text-stone-600 text-lg leading-relaxed mb-8 font-light">
                                From glamorous red-carpet looks to subtle evening elegance, our artists create customized styles that ensure you are the center of attention at any event.
                            </p>
                            <a className="inline-flex items-center gap-2 text-primary font-bold border-b-2 border-primary-container pb-1 hover:border-accent-gold transition-colors" href="#">
                                View Occasion Gallery <span className="material-symbols-outlined">trending_flat</span>
                            </a>
                        </div>
                    </div>
                    {/*  More Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pt-16">
                        <div className="text-center group">
                            <div className="w-20 h-20 bg-cream rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-container transition-colors">
                                <span className="material-symbols-outlined text-primary text-3xl">content_cut</span>
                            </div>
                            <h4 className="font-headline text-xl mb-3">Hair Styling</h4>
                            <p className="text-sm text-stone-500 font-light px-4">Bespoke cuts and sophisticated styling for every texture.</p>
                        </div>
                        <div className="text-center group">
                            <div className="w-20 h-20 bg-cream rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-container transition-colors">
                                <span className="material-symbols-outlined text-primary text-3xl">spa</span>
                            </div>
                            <h4 className="font-headline text-xl mb-3">Skin Care</h4>
                            <p className="text-sm text-stone-500 font-light px-4">Rejuvenating facials using botanical luxury products.</p>
                        </div>
                        <div className="text-center group">
                            <div className="w-20 h-20 bg-cream rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-container transition-colors">
                                <span className="material-symbols-outlined text-primary text-3xl">flare</span>
                            </div>
                            <h4 className="font-headline text-xl mb-3">Precision Grooming</h4>
                            <p className="text-sm text-stone-500 font-light px-4">Expert threading and waxing for defined perfection.</p>
                        </div>
                        <div className="text-center group">
                            <div className="w-20 h-20 bg-cream rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-container transition-colors">
                                <span className="material-symbols-outlined text-primary text-3xl">school</span>
                            </div>
                            <h4 className="font-headline text-xl mb-3">Academy</h4>
                            <p className="text-sm text-stone-500 font-light px-4">Professional training for the next generation of artists.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*  Bridal Highlight Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center py-24 overflow-hidden" id="bridal">
            {/*  Background Layer */}
            <div className="absolute inset-0 z-0">
                <img alt="Bridal Elegance" className="w-full h-full object-cover scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv09i9xjVsSi6-l8OfUSUhArP0Qja4y_wHWSJWVuymOhNjDQOp2-nLrhxKpgnlm383HLkr_yp41A9Wt8Zip2P4JGodWyQPo6YJiYwzOJgMib2pSkK6kDqAO-v5DiAurxe2fgwfC5tQmbgN82qo5ZyL5HBnfTrVPZk8-nyEY_GtLcb3_ZL3ci3YJU0BeJVWtm0rETgI1NAX9weCD9g8DEgVaoctRqqDe99jX1GS136IuIT7iuJDpX9B1JZvRnuBaAVn_EZFxn9Wg7E" />
                <div className="absolute inset-0 bg-primary/20 backdrop-sepia-[0.2]"></div>
            </div>
            {/*  Floating Content Card */}
            <div className="relative z-10 container mx-auto px-8 flex justify-center lg:justify-end">
                <div className="glass-card max-w-xl p-10 md:p-16 rounded-[4rem] text-center lg:text-left shadow-2xl border-white/50">
                    <span className="text-primary font-bold tracking-[0.4em] text-xs uppercase mb-6 block">The Royal Trousseau</span>
                    <h2 className="font-headline text-4xl md:text-5xl text-stone-900 mb-8 leading-tight italic">Timeless Bridal Artistry</h2>
                    <p className="text-stone-800 text-lg leading-relaxed mb-10 font-medium">
                        We believe every bride deserves a look that is as unique as her love story. Our immersive bridal service combines premium artistry with a luxury atmosphere, ensuring you feel confident and ethereal on your most special day.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <button className="bg-primary text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-on-primary-container transition-all">
                            Book Bridal Consultation
                        </button>
                        <button className="bg-white/50 backdrop-blur-md text-primary border border-primary/20 px-10 py-4 rounded-full font-bold hover:bg-white transition-all">
                            View Lookbook
                        </button>
                    </div>
                </div>
            </div>
        </section>
        {/*  Before & After Transformation Section */}
        <section className="py-24 bg-surface" id="transformations">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <span className="text-accent-gold font-bold tracking-[0.3em] text-xs uppercase mb-4 block">Visual Magic</span>
                    <h2 className="font-headline text-5xl md:text-6xl text-on-surface mb-6">Before &amp; After Transformation</h2>
                    <p className="text-stone-500 font-body text-lg max-w-2xl mx-auto">See the real transformation of our bridal and beauty makeup work</p>
                    <div className="h-1 w-20 bg-primary-container mx-auto mt-6"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {/*  Transformation Card 1 */}
                    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border-b-4 border-primary-container/30">
                        <div className="flex h-72">
                            <div className="relative w-1/2 overflow-hidden border-r border-white/20">
                                <img alt="Before" className="w-full h-full object-cover grayscale-[0.5]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLbrxu8WYD58Ajvqp_sxa7oaTcHcfNCb22b-VLDLS257SeEMrR4lrqjqpK3rWYd-kBa2XA6KcWsAsYU_6ohzCZsv0vmixs_pvJ1KmPdtPbDbfNQCdUjnS5eW28EMctO3usWqhEWKn-xsgtuBMPxUPOV7XvqnEfkQo71SScdGWKad9Z1vSHkrR7LT7ocqWSjgoQ8nefaLcf7dt3OnIuYiqdmAsrE00Z5CEoIK52TfPEWo26Ns8ucej2nYa_Dh79SWM5x1t46e_P4Wk" />
                                <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">Before</div>
                            </div>
                            <div className="relative w-1/2 overflow-hidden">
                                <img alt="After" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv09i9xjVsSi6-l8OfUSUhArP0Qja4y_wHWSJWVuymOhNjDQOp2-nLrhxKpgnlm383HLkr_yp41A9Wt8Zip2P4JGodWyQPo6YJiYwzOJgMib2pSkK6kDqAO-v5DiAurxe2fgwfC5tQmbgN82qo5ZyL5HBnfTrVPZk8-nyEY_GtLcb3_ZL3ci3YJU0BeJVWtm0rETgI1NAX9weCD9g8DEgVaoctRqqDe99jX1GS136IuIT7iuJDpX9B1JZvRnuBaAVn_EZFxn9Wg7E" />
                                <div className="absolute bottom-2 right-2 bg-accent-gold text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">After</div>
                            </div>
                        </div>
                        <div className="p-8">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="material-symbols-outlined text-accent-gold text-sm">stars</span>
                                <span className="text-xs font-bold uppercase tracking-wider text-primary">Bridal Makeup</span>
                            </div>
                            <h4 className="font-headline text-2xl mb-4 italic">Ethereal Glow Bridal</h4>
                            <p className="text-stone-500 text-sm font-light mb-6">Enhanced natural features with a luminous base and soft editorial contouring for a timeless finish.</p>
                            <button className="w-full py-3 border border-primary-container text-primary font-bold rounded-full hover:bg-primary-container/20 transition-colors flex items-center justify-center gap-2">
                                View Details <span className="material-symbols-outlined text-sm">open_in_new</span>
                            </button>
                        </div>
                    </div>
                    {/*  Transformation Card 2 */}
                    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border-b-4 border-primary-container/30">
                        <div className="flex h-72">
                            <div className="relative w-1/2 overflow-hidden border-r border-white/20">
                                <img alt="Before" className="w-full h-full object-cover grayscale-[0.5]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrMA-mkn21qzUeNz9MMVt0QcTamTRIJ_6cyPFUJc36Y2RQMolhnP1rSuEtMv2ZM3qAaSJCtE7WVLHCeqKPf9Loah0hxvDFchrpfPMX345QwduCl2mJnd9Vwc0aoF-HCvwAIh-OkKgJJ9CGmd-3HROM1Xo2xchToYDb0tALajVsp6UQa2Sjn91OD5QG4kagKbMxM3n6nP4rjeEM2dju9z12IKhDo0qP5TVUPIbE2TNqKxyCeKkn9dqGR1ggzCcBKiEtCdpZULGHQd4" />
                                <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">Before</div>
                            </div>
                            <div className="relative w-1/2 overflow-hidden">
                                <img alt="After" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKpbCoJfNoWtR5mZbzVP7fvg71TNUosXvg4tf9kzJqVWtavPiQcB3xzpriNk_JICLzBZDnpbQ87hN8KimCFvA7QXI7rYVoPPTJ9tZ2sYQhgITpbArpeDNeQm51q3tLCuyakbb_qpkNhSsjB8huu35tKsUj1tWkCZudkyuXkrqLWTJ67d8TCUZcZaYjfccHrhNC2a3iFKc4yX_imh3MQxRRx6_jrTCmkLBJRgCJg5_VxCvtZBizWwI5UG5BA2wdNToJDG_CHBRWNfc" />
                                <div className="absolute bottom-2 right-2 bg-accent-gold text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">After</div>
                            </div>
                        </div>
                        <div className="p-8">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="material-symbols-outlined text-accent-gold text-sm">auto_awesome</span>
                                <span className="text-xs font-bold uppercase tracking-wider text-primary">Party Makeup</span>
                            </div>
                            <h4 className="font-headline text-2xl mb-4 italic">Smokey Glam Look</h4>
                            <p className="text-stone-500 text-sm font-light mb-6">Red carpet ready transformation focusing on bold eye definition and velvet matte skin finish.</p>
                            <button className="w-full py-3 border border-primary-container text-primary font-bold rounded-full hover:bg-primary-container/20 transition-colors flex items-center justify-center gap-2">
                                View Details <span className="material-symbols-outlined text-sm">open_in_new</span>
                            </button>
                        </div>
                    </div>
                    {/*  Transformation Card 3 */}
                    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border-b-4 border-primary-container/30">
                        <div className="flex h-72">
                            <div className="relative w-1/2 overflow-hidden border-r border-white/20">
                                <img alt="Before" className="w-full h-full object-cover grayscale-[0.5]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdS3mTl_V3etbKHd4-xR0-Snruv_3KygmpMVUlO6bBlVyOGe8ZEB_p6tQZYomQEGrlzVZgpj1MTvgYsLfoRUik2gf_0yQZ6J4Do4FUpZcu2q9bZ7sxxrT0mRSqT6w5jxgHnuEI1cMBhgutAZOxCCTlkWMko_wRiLYK-dtbTJQWnFKCV4HFUBE-tsLKwEE0S1ibar3VZ8axhWcElSpjKzKexxWrnIHV3FCUzwRTgOlTToyAZG9Twa3xGuaQ_VJPnjZ4H_D33PdIMb8" />
                                <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">Before</div>
                            </div>
                            <div className="relative w-1/2 overflow-hidden">
                                <img alt="After" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_a95bl9E9dAXrDNchFk4pMkhpMu0JZ05-sm9fWlukZmjYQ80ksEOZBUiSajS6_Z2ePE924L_q0XQTBBgkGaOTU39kRH21I6ftH4aEiq6k4B1U0xs_PYNCU-aKCdkED5TtMdC9nddJMse2HM8Pu3I-dcrjOgGNFfEJ0Vztcf6EDWWT2BaymMNf4W828b5QBy7Oi0SL-AqF9zvOvFrIhvgFsnO1JY6VnjK6TIN4v6mwxcssgfNJeB6lSp7QSvlVWo2iKrwQpuTOXc0" />
                                <div className="absolute bottom-2 right-2 bg-accent-gold text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">After</div>
                            </div>
                        </div>
                        <div className="p-8">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="material-symbols-outlined text-accent-gold text-sm">brush</span>
                                <span className="text-xs font-bold uppercase tracking-wider text-primary">Bridal Makeup</span>
                            </div>
                            <h4 className="font-headline text-2xl mb-4 italic">Regal Heritage Look</h4>
                            <p className="text-stone-500 text-sm font-light mb-6">Traditional aesthetic met with modern techniques to create a majestic, high-definition bridal glow.</p>
                            <button className="w-full py-3 border border-primary-container text-primary font-bold rounded-full hover:bg-primary-container/20 transition-colors flex items-center justify-center gap-2">
                                View Details <span className="material-symbols-outlined text-sm">open_in_new</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*  Instagram Work Section */}
        <section className="py-24 bg-white" id="instagram-feed">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <span className="text-accent-gold font-bold tracking-[0.3em] text-xs uppercase mb-4 block">Follow Our Journey</span>
                    <h2 className="font-headline text-5xl md:text-6xl text-on-surface mb-6">Latest Makeup Work</h2>
                    <p className="text-stone-500 font-body text-lg max-w-2xl mx-auto">See our latest bridal and beauty makeup from Instagram</p>
                    <div className="h-1 w-20 bg-primary-container mx-auto mt-6"></div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-8 mb-16">
                    {/*  Instagram Card 1 */}
                    <a className="relative group block aspect-square rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-primary-container/10" href="#">
                        <img alt="Instagram Post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_a95bl9E9dAXrDNchFk4pMkhpMu0JZ05-sm9fWlukZmjYQ80ksEOZBUiSajS6_Z2ePE924L_q0XQTBBgkGaOTU39kRH21I6ftH4aEiq6k4B1U0xs_PYNCU-aKCdkED5TtMdC9nddJMse2HM8Pu3I-dcrjOgGNFfEJ0Vztcf6EDWWT2BaymMNf4W828b5QBy7Oi0SL-AqF9zvOvFrIhvgFsnO1JY6VnjK6TIN4v6mwxcssgfNJeB6lSp7QSvlVWo2iKrwQpuTOXc0" />
                        <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30 text-white">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                                </svg>
                            </div>
                        </div>
                    </a>
                    {/*  Instagram Card 2 */}
                    <a className="relative group block aspect-square rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-primary-container/10" href="#">
                        <img alt="Instagram Post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKpbCoJfNoWtR5mZbzVP7fvg71TNUosXvg4tf9kzJqVWtavPiQcB3xzpriNk_JICLzBZDnpbQ87hN8KimCFvA7QXI7rYVoPPTJ9tZ2sYQhgITpbArpeDNeQm51q3tLCuyakbb_qpkNhSsjB8huu35tKsUj1tWkCZudkyuXkrqLWTJ67d8TCUZcZaYjfccHrhNC2a3iFKc4yX_imh3MQxRRx6_jrTCmkLBJRgCJg5_VxCvtZBizWwI5UG5BA2wdNToJDG_CHBRWNfc" />
                        <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30 text-white">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                                </svg>
                            </div>
                        </div>
                    </a>
                    {/*  Instagram Card 3 */}
                    <a className="relative group block aspect-square rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-primary-container/10" href="#">
                        <img alt="Instagram Post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvqZZjBLMVR_Rq7yeHJZubyRMKCyQd87UHwdrHeSyDCuNei4vYYJMpctNQGCIm_7iAxNVOV2FqUC5l6N-2ywFc3MroXvk_r00xKz-RllgZiKxp9qYtWuwf7BOfyuwFt1vphbPaqEn3UY1GWISxERefyMzYibzL5W62loGBLTIrTjM8J91MYry_q01yTB6CvOQ79zV7I885yZ6iH63SxNLuJ_Ak9C9dScjl1p4H-8N0cQHrC9rDVd25ZFRju0GfAv3Qjes0Af6uPyU" />
                        <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30 text-white">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                                </svg>
                            </div>
                        </div>
                    </a>
                    {/*  Instagram Card 4 */}
                    <a className="relative group block aspect-square rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-primary-container/10" href="#">
                        <img alt="Instagram Post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa0OF_QOYK-UkNy-W-uwUcrnMsfDerB00GfOZb9s6SvMXMWMqYR5GsHFdgwg87G-l3OymAYKy2S3YU5RULfVbVCrqK1LLLh3YKuKLnl5HOeM2IBz4icNkhnOYqnMcELUonaIxgK0P9vMEzOaxS2186yafS5-Rmw32GpFo2mEX-MaIIiBuDDkmcywoieVQqkefgJj8G7kiQLhoNkn8M1Ug57rWiPPM7G8DJqbRZ6DPWWi8qYvbj_PzLVaOp2WDhKXb8bvYbuVohKiM" />
                        <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30 text-white">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                                </svg>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>

        {/*  Special Offers Section */}
        <section className="py-24 bg-primary-container/10" id="offers">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <span className="text-accent-gold font-bold tracking-[0.3em] text-xs uppercase mb-4 block">Exclusive Benefits</span>
                    <h2 className="font-headline text-5xl md:text-6xl text-on-surface mb-6">Special Offers</h2>
                    <p className="text-stone-500 font-body text-lg max-w-2xl mx-auto">Enjoy our latest beauty and training offers</p>
                    <div className="h-1 w-20 bg-primary-container mx-auto mt-6"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/*  Offer Card 1 */}
                    <div className="relative bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-lg transition-all border border-primary-container/20 group">
                        <div className="absolute top-6 right-6 bg-accent-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">10% OFF</div>
                        <div className="w-16 h-16 bg-cream rounded-2xl flex items-center justify-center mb-6 text-primary">
                            <span className="material-symbols-outlined text-3xl">celebration</span>
                        </div>
                        <h3 className="font-headline text-2xl mb-4 italic text-on-surface">Bridal Makeup Special</h3>
                        <p className="text-stone-500 font-light text-sm mb-6 leading-relaxed">Book your wedding dates for the upcoming season and receive a luxury gift kit along with a flat 10% discount on all packages.</p>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-8">
                            <span className="material-symbols-outlined text-[12px]">schedule</span> Valid till Oct 30, 2024
                        </div>
                        <div className="flex flex-col gap-3">
                            <button className="w-full bg-primary text-white py-3 rounded-full font-bold hover:bg-on-primary-container transition-colors text-sm">Book Now</button>
                            <button className="w-full border border-primary-container text-primary py-3 rounded-full font-bold hover:bg-primary-container/10 transition-colors text-sm flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-sm">chat</span> WhatsApp
                            </button>
                        </div>
                    </div>
                    {/*  Offer Card 2 */}
                    <div className="relative bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-lg transition-all border border-primary-container/20 group">
                        <div className="absolute top-6 right-6 bg-accent-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">SAVE ₹5,000</div>
                        <div className="w-16 h-16 bg-cream rounded-2xl flex items-center justify-center mb-6 text-primary">
                            <span className="material-symbols-outlined text-3xl">school</span>
                        </div>
                        <h3 className="font-headline text-2xl mb-4 italic text-on-surface">Professional Training</h3>
                        <p className="text-stone-500 font-light text-sm mb-6 leading-relaxed">Early bird discount for our 3-month Professional Beautician Certification course. Kickstart your career in the beauty industry.</p>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-8">
                            <span className="material-symbols-outlined text-[12px]">schedule</span> Batch starts Nov 1st
                        </div>
                        <div className="flex flex-col gap-3">
                            <button className="w-full bg-primary text-white py-3 rounded-full font-bold hover:bg-on-primary-container transition-colors text-sm">Book Now</button>
                            <button className="w-full border border-primary-container text-primary py-3 rounded-full font-bold hover:bg-primary-container/10 transition-colors text-sm flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-sm">chat</span> WhatsApp
                            </button>
                        </div>
                    </div>
                    {/*  Offer Card 3 */}
                    <div className="relative bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-lg transition-all border border-primary-container/20 group">
                        <div className="absolute top-6 right-6 bg-accent-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">COMBO PRICE</div>
                        <div className="w-16 h-16 bg-cream rounded-2xl flex items-center justify-center mb-6 text-primary">
                            <span className="material-symbols-outlined text-3xl">auto_fix_high</span>
                        </div>
                        <h3 className="font-headline text-2xl mb-4 italic text-on-surface">Party Makeup Combo</h3>
                        <p className="text-stone-500 font-light text-sm mb-6 leading-relaxed">Book for 3 or more people and get special group pricing. Perfect for bridesmaids, parties, and festive celebrations.</p>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-8">
                            <span className="material-symbols-outlined text-[12px]">schedule</span> Limited Availability
                        </div>
                        <div className="flex flex-col gap-3">
                            <button className="w-full bg-primary text-white py-3 rounded-full font-bold hover:bg-on-primary-container transition-colors text-sm">Book Now</button>
                            <button className="w-full border border-primary-container text-primary py-3 rounded-full font-bold hover:bg-primary-container/10 transition-colors text-sm flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-sm">chat</span> WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>


        {/*  Training Center Preview */}
        <section className="py-24 bg-surface" id="training">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                    <div>
                        <h2 className="font-headline text-4xl text-on-surface mb-4">Vocational Training Center</h2>
                        <p className="text-stone-500 font-body">Certified courses to shape the future of beauty artists.</p>
                    </div>
                    <button className="bg-primary text-white px-8 py-3 rounded-full font-bold">Join Training</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white rounded-3xl overflow-hidden border border-primary-container/30 editorial-shadow group">
                        <div className="h-48 bg-primary-container flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary text-6xl group-hover:scale-110 transition-transform">brush</span>
                        </div>
                        <div className="p-8">
                            <h3 className="font-headline text-2xl mb-3">Basic Beautician Course</h3>
                            <p className="text-sm text-stone-500 mb-6 font-body">Foundation in skin, hair, and makeup basics for beginners.</p>
                            <span className="text-primary font-bold">Duration: 3 Months</span>
                        </div>
                    </div>
                    <div className="bg-white rounded-3xl overflow-hidden border border-primary-container/30 editorial-shadow group">
                        <div className="h-48 bg-primary-container flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary text-6xl group-hover:scale-110 transition-transform">star</span>
                        </div>
                        <div className="p-8">
                            <h3 className="font-headline text-2xl mb-3">Advanced Beautician Course</h3>
                            <p className="text-sm text-stone-500 mb-6 font-body">Advanced chemical treatments, styling, and salon management.</p>
                            <span className="text-primary font-bold">Duration: 6 Months</span>
                        </div>
                    </div>
                    <div className="bg-white rounded-3xl overflow-hidden border border-primary-container/30 editorial-shadow group">
                        <div className="h-48 bg-primary-container flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary text-6xl group-hover:scale-110 transition-transform">celebration</span>
                        </div>
                        <div className="p-8">
                            <h3 className="font-headline text-2xl mb-3">Bridal Makeup Training</h3>
                            <p className="text-sm text-stone-500 mb-6 font-body">Master the art of high-definition bridal and airbrush makeup.</p>
                            <span className="text-primary font-bold">Duration: 2 Months</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/*  Reviews Section */}
        <section className="py-24 bg-primary-container/10">
            <div className="max-w-7xl mx-auto px-8">
                <h2 className="font-headline text-4xl text-center mb-16">What Our Clients Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-[2rem] editorial-shadow border border-white">
                        <div className="flex text-accent-gold mb-4">
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                        </div>
                        <p className="text-stone-600 mb-6 italic">"The bridal makeup was beyond my expectations. I felt like a queen on my wedding day!"</p>
                        <div className="font-bold">- Priya Sharma</div>
                    </div>
                    <div className="bg-white p-8 rounded-[2rem] editorial-shadow border border-white">
                        <div className="flex text-accent-gold mb-4">
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                        </div>
                        <p className="text-stone-600 mb-6 italic">"The Advanced Course helped me start my own salon. The training quality is exceptional."</p>
                        <div className="font-bold">- Anjali Verma</div>
                    </div>
                    <div className="bg-white p-8 rounded-[2rem] editorial-shadow border border-white">
                        <div className="flex text-accent-gold mb-4">
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star_half</span>
                        </div>
                        <p className="text-stone-600 mb-6 italic">"Best hair styling and skin treatment in the city. Very professional and friendly staff."</p>
                        <div className="font-bold">- Megha Das</div>
                    </div>
                </div>
            </div>
        </section>
        {/*  Footer CTA */}
        <section className="py-20 bg-white border-y border-primary-container/20">
            <div className="max-w-4xl mx-auto px-8 text-center">
                <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-8 italic">Book Your Appointment Today</h2>
                <p className="text-stone-500 mb-10 text-lg font-light">Experience the luxury of professional beauty artistry and personal care.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="bg-primary text-white px-12 py-4 rounded-full font-bold text-lg editorial-shadow hover:scale-105 transition-transform w-full sm:w-auto">
                        Book Appointment
                    </button>
                    <a className="flex items-center justify-center gap-3 bg-white text-primary border border-primary-container px-12 py-4 rounded-full font-bold text-lg hover:bg-primary-container/20 transition-colors w-full sm:w-auto" href="https://wa.me/yournumber">
                        <span className="material-symbols-outlined">chat</span>
                        WhatsApp Now
                    </a>
                </div>
            </div>
        </section>
        {/*  Visit/Contact Section: Redesigned Hub */}
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                    {/*  Contact Cards Hub */}
                    <div className="lg:col-span-5 flex flex-col justify-between">
                        <div>
                            <span className="text-accent-gold font-bold tracking-[0.3em] text-xs uppercase mb-4 block">Find Us</span>
                            <h2 className="font-headline text-5xl mb-12">Visit Our <br /><span className="italic">Atelier</span></h2>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-cream p-8 rounded-3xl border border-primary-container/20 group hover:border-accent-gold transition-colors">
                                <div className="flex items-center gap-6">
                                    <div className="bg-white p-4 rounded-2xl text-accent-gold shadow-sm">
                                        <span className="material-symbols-outlined text-3xl">location_on</span>
                                    </div>
                                    <div>
                                        <h4 className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Our Studio</h4>
                                        <p className="text-stone-800 font-medium">123 Beauty Lane, Elite Plaza, Kolkata, West Bengal</p>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="bg-cream p-8 rounded-3xl border border-primary-container/20 group hover:border-accent-gold transition-colors">
                                    <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center text-accent-gold shadow-sm mb-4">
                                        <span className="material-symbols-outlined">call</span>
                                    </div>
                                    <h4 className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Call Us</h4>
                                    <p className="text-stone-800 font-medium">+91 98765 43210</p>
                                </div>
                                <a className="bg-cream p-8 rounded-3xl border border-primary-container/20 group hover:border-accent-gold transition-colors" href="#">
                                    <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center text-accent-gold shadow-sm mb-4">
                                        <span className="material-symbols-outlined">chat</span>
                                    </div>
                                    <h4 className="text-xs uppercase tracking-widest text-primary font-bold mb-1">WhatsApp</h4>
                                    <p className="text-stone-800 font-medium">Message us now</p>
                                </a>
                            </div>
                        </div>
                    </div>
                    {/*  Map Integration */}
                    <div className="lg:col-span-7">
                        <div className="h-full min-h-[500px] rounded-[3rem] overflow-hidden relative shadow-2xl border-8 border-white group">
                            <div className="absolute inset-0 bg-stone-100 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-700">
                                {/*  Stylized Map Placeholder */}
                                <div className="text-center p-12">
                                    <div className="w-24 h-24 bg-primary-container rounded-full flex items-center justify-center mx-auto mb-6">
                                        <span className="material-symbols-outlined text-primary text-5xl">explore</span>
                                    </div>
                                    <p className="font-headline text-2xl mb-4 italic">Locate Us in Kolkata</p>
                                    <p className="text-stone-500 max-w-sm mx-auto mb-8">Located at the heart of the city's fashion district, our atelier offers a peaceful sanctuary for your beauty needs.</p>
                                    <button className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">Open in Google Maps</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>)
}