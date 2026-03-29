export default function AboutPage() {
    return (<>
        {/* Hero Section */}
        <section className="relative h-[614px] flex items-center justify-center overflow-hidden mb-24">
            <div className="absolute inset-0 z-0">
                <img className="w-full h-full object-cover opacity-80 scale-105" data-alt="luxury beauty salon interior with soft ambient lighting golden accents and minimalist furniture elegant atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC81mQQVCIdnCfqRRytq40aypY7q6e7AtPDgaGGoLOwS-_1FW3Tgpx30whlB2BpXvgurvxH4uKDY4c3GWD-JuhThJcctfYuAdTFadsM2NA1FzzIO_ua_cQGU6ZLCkFOcPUsHX8b8eN4at_RwYRaCo1fMsQXdUgNZkxfLv8ayCyWKTWakxA1noBzKwj6VrjcC4SguZz7kSuJ6mJsDSzRx4QXNc7GkCO3WD5Md-h3LlZDEIBNcS2LMoAbJeMKO7xfkLQxf5K0V0oyRXI" />
                <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background"></div>
            </div>
            <div className="relative z-10 text-center px-6">
                <span className="font-label text-sm uppercase tracking-[0.3em] text-primary mb-4 block">Crafting Elegance</span>
                <h1 className="font-headline text-5xl md:text-7xl editorial-spacing text-on-surface mb-6">Our Legacy of Beauty</h1>
            </div>
        </section>
        {/* Mission & Vision */}
        <section className="max-w-5xl mx-auto px-8 mb-32">
            <div className="grid md:grid-cols-2 gap-16 items-start">
                <div className="p-12 bg-surface-container-low rounded-xl">
                    <h2 className="font-headline text-3xl mb-6 text-primary">Our Mission</h2>
                    <p className="font-body text-lg leading-relaxed text-on-surface-variant">
                        To empower every individual through bespoke beauty experiences and professional education, fostering confidence and artistry in a space of refined luxury.
                    </p>
                </div>
                <div className="p-12 border border-outline-variant/30 rounded-xl mt-12 md:mt-24">
                    <h2 className="font-headline text-3xl mb-6 text-secondary">Our Vision</h2>
                    <p className="font-body text-lg leading-relaxed text-on-surface-variant">
                        To become the global benchmark for editorial beauty and vocational training, where tradition meets innovation to create the artisans of tomorrow.
                    </p>
                </div>
            </div>
        </section>
        {/* Our Story */}
        <section className="bg-surface-container-low py-32 mb-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
                <div className="relative">
                    <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl"></div>
                    <img className="rounded-xl shadow-2xl relative z-10 w-full h-[500px] object-cover" data-alt="close up of premium beauty tools on a marble counter high fashion aesthetic soft pink and beige tones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEeLV2EohKheHTTCm_T3JDekZJbmpF75Qy2lIFLAUBUWejlHusPLv7TAa0vDZKz9fUV9cqqTSZNRTgOdJSMZWoGqTT0Iu1rx49PZW6K4xvgVqtl18YkBkXDGGzsWIIDN9ZK9zUwzNme4IwMNE9pDbl9eTFMtEJHBG0TQvvmcRWG7JuhejyOORfGLVeNaCbwU1WrRsUVYEr10BwubsmrqAEWPrM8_937lvKuXZnjjR_fSIGUhaD2qsqyfTinrn2zyzZxuULcohaafU" />
                    <div className="absolute -bottom-8 -right-8 p-8 bg-white rounded-lg shadow-xl z-20 hidden lg:block">
                        <p className="font-headline italic text-xl text-primary">Established 2012</p>
                    </div>
                </div>
                <div className="flex flex-col gap-6">
                    <span className="font-label text-xs tracking-widest uppercase text-secondary">The Journey</span>
                    <h2 className="font-headline text-4xl editorial-spacing">The Story Behind New Jashmine</h2>
                    <p className="text-on-surface-variant leading-relaxed text-lg">
                        What started as a boutique vision in the heart of the city has blossomed into a sanctuary for those seeking more than just a service. New Jashmine Beauty Parlour &amp; Training Center was born from a passion for meticulous detail and the belief that beauty is an art form that deserves professional mastery.
                    </p>
                    <p className="text-on-surface-variant leading-relaxed text-lg">
                        Over the past decade, we have redefined the standards of care, combining high-end editorial techniques with a warm, welcoming atmosphere. Our training center has since empowered over 500 graduates to launch their own careers in the beauty industry.
                    </p>
                </div>
            </div>
        </section>
        {/* Why Choose Us */}
        <section className="max-w-7xl mx-auto px-8 mb-32">
            <div className="text-center mb-16">
                <h2 className="font-headline text-4xl mb-4">Why Choose Ethereal Atelier</h2>
                <div className="h-1 w-24 bg-primary mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Card 1 */}
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-6 text-primary">
                        <span className="material-symbols-outlined text-3xl">verified_user</span>
                    </div>
                    <h3 className="font-headline text-xl mb-3">Expert Professionals</h3>
                    <p className="text-sm text-on-surface-variant">Our team consists of certified masters with international editorial experience.</p>
                </div>
                {/* Card 2 */}
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-6 text-primary">
                        <span className="material-symbols-outlined text-3xl">spa</span>
                    </div>
                    <h3 className="font-headline text-xl mb-3">Quality Products</h3>
                    <p className="text-sm text-on-surface-variant">We exclusively use premium, hypoallergenic, and ethically sourced beauty brands.</p>
                </div>
                {/* Card 3 */}
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-6 text-primary">
                        <span className="material-symbols-outlined text-3xl">clean_hands</span>
                    </div>
                    <h3 className="font-headline text-xl mb-3">Hygienic Environment</h3>
                    <p className="text-sm text-on-surface-variant">Medical-grade sterilization and a pristine atmosphere for your peace of mind.</p>
                </div>
                {/* Card 4 */}
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-6 text-primary">
                        <span className="material-symbols-outlined text-3xl">school</span>
                    </div>
                    <h3 className="font-headline text-xl mb-3">Advanced Training</h3>
                    <p className="text-sm text-on-surface-variant">Cutting-edge curriculum designed for the modern beauty professional.</p>
                </div>
            </div>
        </section>
        {/* Meet the Founder */}
        <section className="max-w-6xl mx-auto px-8 mb-32">
            <div className="bg-surface-container-high rounded-xl overflow-hidden flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 h-[600px]">
                    <img className="w-full h-full object-cover" data-alt="portrait of a professional woman founder in elegant business attire soft studio lighting warm tones professional beauty industry leader" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXonvsDzU3ANSY81qbF6qPl-A8LwIiY4ZSPTXW2lCoIZjtRwOgs5NKPDHhiAZMnNM_aLLOFFwUdfHKFSmj3cYfySY9Ic7xliBlkTbBgyufbJlbOiUBMnSW8tt0-qFrtd0Fb0Fhl66Zd-psAXhFEuleVWmk98BM-TPs4g_tjYSKAdfJkRcBz9wDcnCShtBxu_7rEOmg_GaJMyADbepxu71Oom6kS7qDsQmj9gRycvOsCq-FoF7VIQRvnNRmCFo8NKvnEM0C2GDchZw" />
                </div>
                <div className="w-full md:w-1/2 p-12 lg:p-20">
                    <span className="font-label text-sm text-secondary font-bold mb-4 block">The Visionary</span>
                    <h2 className="font-headline text-4xl mb-6">Jashmine Kapoor</h2>
                    <p className="text-on-surface-variant leading-relaxed mb-8 italic text-lg">
                        "Beauty is not about masking who you are; it is about illuminating the light that already exists within you. Our mission is to provide the canvas for that light."
                    </p>
                    <p className="text-on-surface-variant leading-relaxed mb-8">
                        With over 15 years in the cosmetic arts, Jashmine founded the Atelier to bridge the gap between luxury service and vocational excellence. Her work has been featured in top fashion editorials, but her true passion lies in teaching the next generation of artists.
                    </p>
                    <div className="flex gap-4">
                        <span className="font-headline text-primary border-b border-primary">Follow her journey</span>
                    </div>
                </div>
            </div>
        </section>
        {/* Our Team Section */}
        <section className="max-w-7xl mx-auto px-8 mb-32">
            <div className="text-center mb-16 max-w-2xl mx-auto">
                <h2 className="font-headline text-4xl mb-6 editorial-spacing">The Artisans of Beauty</h2>
                <p className="text-on-surface-variant leading-relaxed">Meet the master artists and visionary educators behind our studio. Each dedicated professional brings a unique perspective to the craft of editorial beauty.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Team Member 1 */}
                <div className="group bg-surface-container-low rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="aspect-[4/5] overflow-hidden">
                        <img alt="Elena V." className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBigwEpJ6zsjvcFrC3sF6x4Qno25uuZbzuZl5TmIB7n08krFrR95WWqEiZuO-mZitigHlgmpUlkNWenpYZori-rdHySATap1z5LlhngWT35y1hJp9cV4LeKFZgefdqdmc7Hs__ATP_TvQgT-Ynu46kXFoUw2zAgQciIHKvIA3I40cE-_14xXvjVv_-uWj_UKv_qkFQDrdN-sJgsDjc-oA5vh9G2xWuJ_R1LsDOxe5hFSwXk8_dF88K54Wo8VRk0F5BOBtLs1KyosAs" />
                    </div>
                    <div className="p-6 text-center">
                        <h3 className="font-headline text-xl mb-1">Elena Vance</h3>
                        <p className="text-sm text-primary font-label uppercase tracking-wider mb-4">Creative Director</p>
                        <div className="flex justify-center gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
                            <a className="text-on-surface hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">share</span></a>
                            <a className="text-on-surface hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">camera_alt</span></a>
                        </div>
                    </div>
                </div>
                {/* Team Member 2 */}
                <div className="group bg-surface-container-low rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="aspect-[4/5] overflow-hidden">
                        <img alt="Julian R." className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKGBSzROjxI2rh2D5OQSxJ65SDyOqsrmPicCpoKtkKz0xxST_Sz-1zf9r8F2DT-EdfB0-HMBkY8COUZTFdnjsOt1kqWxCkOT5I38IsJ5ukdG8U0h2ABwua7gLu4b3KNjdNkvKueYDof9wWm_VAHlMeiT6DMyEXUddfeysEC7OJkl_fOAcyanwLicm1E95jjBeoXgk9zKCqzExfGFVstIMhdeWuUuMQ0LEBaLns37TPV9BdnwYdKLglVA-6T8j7YfV4ZbHgpaBl8VU" />
                    </div>
                    <div className="p-6 text-center">
                        <h3 className="font-headline text-xl mb-1">Julian Reed</h3>
                        <p className="text-sm text-primary font-label uppercase tracking-wider mb-4">Senior Stylist</p>
                        <div className="flex justify-center gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
                            <a className="text-on-surface hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">share</span></a>
                            <a className="text-on-surface hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">camera_alt</span></a>
                        </div>
                    </div>
                </div>
                {/* Team Member 3 */}
                <div className="group bg-surface-container-low rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="aspect-[4/5] overflow-hidden">
                        <img alt="Sofia M." className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkEt0Tuuo3PD5KRDgVm0WkuJ0OSB9moZUEebdZt0zE6XqnCTxsDyc0RlXQiHDoxtS6FGhAnu_StgiqGf2qNEmY8BXI7vjacdy4AHgYnvLXJIO8dZoHxaBHxLH_9WAIVMCMJue6OjumcRPXP_q1EQ5GFoET3zqK5GM21ozxf_YN0rbwL2C9fSYQHwwDB5KTubKJOxENDM4x1PXqguqCg4jGhLdb61hrAnEZyXE__1jFgBLe0vFeuqehPhV57U3qjesuCClKoNTZFnI" />
                    </div>
                    <div className="p-6 text-center">
                        <h3 className="font-headline text-xl mb-1">Sofia Moretti</h3>
                        <p className="text-sm text-primary font-label uppercase tracking-wider mb-4">Lead Educator</p>
                        <div className="flex justify-center gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
                            <a className="text-on-surface hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">share</span></a>
                            <a className="text-on-surface hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">camera_alt</span></a>
                        </div>
                    </div>
                </div>
                {/* Team Member 4  */}
                <div className="group bg-surface-container-low rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="aspect-[4/5] overflow-hidden">
                        <img alt="Maya K." className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfOcW-iZoaimm6Ir29hspK2vx5fWeCYZvqKatVoFlTzPlNmsWzjWktCycRAkeIqTZVZiU8TY49mGSHxkFYecLbJ_wuCYDdgsbvCs-q14Ny76tVtRcAeOLtO0UA7dAX4bhZUGfe3jMz_Oy-XpawTvkvZuD2AhS8oaFHvMfJM707cuNPXsYy5WFBw4pJp83BZATHXyA-3oHpqv65wpLbe8YvkhJJY1vQ8M0m4KxQKVvlUeuxrrBmPV9jGHXoA0vsv5JGZN3utERWrac" />
                    </div>
                    <div className="p-6 text-center">
                        <h3 className="font-headline text-xl mb-1">Maya Kapoor</h3>
                        <p className="text-sm text-primary font-label uppercase tracking-wider mb-4">Makeup Artist</p>
                        <div className="flex justify-center gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
                            <a className="text-on-surface hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">share</span></a>
                            <a className="text-on-surface hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">camera_alt</span></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>)
}