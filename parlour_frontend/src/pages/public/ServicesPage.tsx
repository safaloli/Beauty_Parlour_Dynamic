export default function ServicesPage() {
    return (<>
        {/* Services Hero*/}
        <section className="relative px-8 py-20 md:py-32 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary-container text-on-primary-container text-xs font-semibold tracking-widest uppercase">The Art of Beauty</span>
                <h1 className="font-headline text-5xl md:text-7xl text-on-surface leading-[1.1] font-bold">
                    Our <span className="italic font-normal text-primary">Beauty</span><br />Services
                </h1>
                <p className="text-on-surface-variant text-lg max-w-lg leading-relaxed">
                    Step into a world where elegance meets expertise. Our curated treatments are designed to enhance your natural grace through professional artistry and premium care.
                </p>
            </div>
            <div className="flex-1 relative">
                <div className="w-full h-[500px] rounded-xl overflow-hidden shadow-2xl rotate-2">
                    <img alt="Elegant makeup station" className="w-full h-full object-cover" data-alt="Close-up of luxury makeup brushes and high-end cosmetic palettes on a marble surface with soft warm atmospheric lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdsuvQ19dpg9zr_R8ud-Jd-4HKKEkemgXWRd_fgDJ_cQ3ten331oWYn-Kxv4fwqKJOgYKM2F9OX8rP3AANAK5AOBja3CSTmFhgy64YxDOGLUY3Uk_18GULNFnRHiO6xPQqSQ-oV2U7YXCujdOpvvGfQF4vLcqINqoYWLO_ALnRmT8jZ22NZ3f8f6A4wwceEn7EsocxZmvo-pj2XoEej9ZncLEQ2OBchyMpeBpwDbRr3haeZhTIQTomVS6lKS9KB-akzE_58yYtN9M" />
                </div>
                <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary-container/20 rounded-full blur-3xl -z-10"></div>
            </div>
        </section>
        {/* Makeup Services*/}
        <section className="bg-surface-container-low py-24 px-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center md:text-left">
                    <h2 className="font-headline text-4xl text-on-surface mb-4">Masterful Makeup</h2>
                    <p className="text-on-surface-variant max-w-xl">From your dream wedding to an evening gala, we create looks that capture your essence and radiate confidence.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Bridal Card*/}
                    <div className="group bg-surface-container-lowest p-4 rounded-xl shadow-[0_10px_30px_rgba(123,85,75,0.04)] hover:shadow-[0_20px_40px_rgba(123,85,75,0.08)] transition-all duration-500">
                        <div className="aspect-[4/5] rounded-xl overflow-hidden mb-6">
                            <img alt="Bridal Makeup" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Detailed portrait of a stunning bride with intricate gold jewelry and soft glowing bridal makeup against a neutral backdrop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC57R3i-dqjCmKv11sj3M14eGwEhibaRWV_UbBsw5bpdN0oYvk5ulFG8d6O0bhdutriWL8m0DDHKAn7haUfkqvAnCYs0KTwA4bzqXiZWy6yY6aI9gtAAoNZTe9ubbSa03Ofn6sx6tZhNbrLlyPG0PUuLHSg_LD7XuT4IL8K_Lpxs5OFaLWgVYi57dZ-YByK5DQjrHTs_9rCeU7L1Q76-yFkDBxeDGXr7vNfXhzcPcOwSSE-oY0YqKlVhWxDCfGBCWByW-sgoxgVB4E" />
                        </div>
                        <h3 className="font-headline text-xl text-on-surface mb-2">Bridal Makeup</h3>
                        <p className="text-sm text-on-surface-variant mb-4">Timeless elegance for your special day, tailored to your heritage and style.</p>
                        <div className="flex items-center text-primary font-semibold">
                            <span className="text-lg">Premium Package</span>
                        </div>
                    </div>
                    {/* Party Card*/}
                    <div className="group bg-surface-container-lowest p-4 rounded-xl shadow-[0_10px_30px_rgba(123,85,75,0.04)] hover:shadow-[0_20px_40px_rgba(123,85,75,0.08)] transition-all duration-500">
                        <div className="aspect-[4/5] rounded-xl overflow-hidden mb-6">
                            <img alt="Party Makeup" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Young woman with glamorous party makeup including smoky eyes and shimmering highlights in a chic urban evening setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHAeaSihlPCXRUBGJtoIrm8m94Y390MRoT152_QPYA6k62yq8AD0gE3xq-ofqsgz22t4j9LzVdCehDigSxN7h7ykzlvPH-t0gsXvwzxU82Pkb-Ua83QKMjUV34h9BR46KeN08MMHreCuivkwhkAVxrOX-2H8dH_x9WRIpGlSrQ3fxc1jZmb3Oxjx4-1DeN06h6UglwIqFgdWpcufOMsuSqjGmLWJ6OCsBf1a5WH0G40GE2Xaa4HXzQ4t1vdnprzkO7T0mtexZcf3w" />
                        </div>
                        <h3 className="font-headline text-xl text-on-surface mb-2">Party Makeup</h3>
                        <p className="text-sm text-on-surface-variant mb-4">Vibrant and long-lasting glamour for any celebration or evening event.</p>
                        <div className="flex items-center text-primary font-semibold">
                            <span className="text-lg">Radiant Look</span>
                        </div>
                    </div>
                    {/* Engagement Card*/}
                    <div className="group bg-surface-container-lowest p-4 rounded-xl shadow-[0_10px_30px_rgba(123,85,75,0.04)] hover:shadow-[0_20px_40px_rgba(123,85,75,0.08)] transition-all duration-500">
                        <div className="aspect-[4/5] rounded-xl overflow-hidden mb-6">
                            <img alt="Engagement Makeup" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Sophisticated woman with soft pastel engagement makeup sitting by a window with natural morning light reflecting in her eyes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKZwhfSPIQWg4kfu3-r16uJq2z8O-7cmZPZ3bLX6CVEQLjzoidE9h7pzAMGRvoCyYORnM1wsSeO6VP1xPoFvSxgbyQOEkJaGMFq_E50eyBXFV8vXB3MmdDGgRdZl8SFi3I7Tsx3JRRxXF1mEYDV4c2gQU6bvX_UBZMPjxA_11XGFP50M8BvRSEtN7rajuiunFrppqwQ3lp88gHKVw0oAcL5f4ts8PVqc9RTGYUpCBXP3EVJlKSix-YqEh9tLCC3eRskBNub2QODVY" />
                        </div>
                        <h3 className="font-headline text-xl text-on-surface mb-2">Engagement Makeup</h3>
                        <p className="text-sm text-on-surface-variant mb-4">A delicate balance of natural glow and celebratory brilliance.</p>
                        <div className="flex items-center text-primary font-semibold">
                            <span className="text-lg">Graceful Glow</span>
                        </div>
                    </div>
                    {/* Reception Card*/}
                    <div className="group bg-surface-container-lowest p-4 rounded-xl shadow-[0_10px_30px_rgba(123,85,75,0.04)] hover:shadow-[0_20px_40px_rgba(123,85,75,0.08)] transition-all duration-500">
                        <div className="aspect-[4/5] rounded-xl overflow-hidden mb-6">
                            <img alt="Reception Makeup" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="High-glamour reception look with bold lipstick and dramatic lashes in a luxury hotel lounge setting with golden lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8aLT6oM60fKEacF9mRAJJRiXLwJYMGtJIwB9Gy3CbWp9YRfe5ldxpPEUlpIMgblRTygudz9a0MraV3kdvHVl3Mbur5kt8OjzMXy5BUW_7Z8jBl1qPXXmEx-Z7EKZtVKccy04ear7jPeV-T71lN_SfIX_ERIkReDmioee1kKo6h80v9Rr57_me7TARCgc6KowuYFvCnCSWTRY8ThRDUmde4ELC1XBBHf_xrVJgnkFKWs5HO0yWzdYsE4N9LEQqsewicN3n-fEydDM" />
                        </div>
                        <h3 className="font-headline text-xl text-on-surface mb-2">Reception Makeup</h3>
                        <p className="text-sm text-on-surface-variant mb-4">Bold, sophisticated styling designed to shine under banquet lights.</p>
                        <div className="flex items-center text-primary font-semibold">
                            <span className="text-lg">Stellar Shine</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* Hair Services*/}
        <section className="py-24 px-8 bg-surface">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="text-center md:text-left">
                        <h2 className="font-headline text-4xl text-on-surface mb-4">Couture Hair Artistry</h2>
                        <p className="text-on-surface-variant max-w-xl">Transform your look with precision cuts and bespoke coloring that celebrates your hair's unique texture.</p>
                    </div>
                    <div className="hidden md:block">
                        <span className="material-symbols-outlined text-secondary text-5xl opacity-30">content_cut</span>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Hair Cut*/}
                    <div className="relative overflow-hidden rounded-xl bg-surface-container shadow-sm group">
                        <div className="h-80 w-full">
                            <img alt="Precision Hair Cut" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" data-alt="Stylist performing a precision bob haircut on a client with shiny dark hair in a bright modern salon environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCc-sLyehLqJrzclSzBvPytQFlkGD6nR88O2nW0UOHVZxzblNxI_avchPoBxSkXHwkP9OYrcOnJijd4RphvYeLITjz2uUc331EANBiw7BTHiVhrCQojFfKhgOo-gDGlDAb9aOPwveCUhSF_H-T4sN3kVbfrJ4TSVsJy-hBbCwTUroZW6W2RxH1dwmLJc66lcc2pVHoV4Qk5Khgs73hWI_e8YWhKB2zKTAE7OXsYErhwhIGlZaAQKuR0I7NanPeTCenL6WiGRp7zh7Y" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h4 className="text-white font-headline text-xl">Hair Cut</h4>
                            <p className="text-stone-300 text-xs mt-2 uppercase tracking-widest">Precision &amp; Style</p>
                        </div>
                    </div>
                    {/* Hair Styling*/}
                    <div className="relative overflow-hidden rounded-xl bg-surface-container shadow-sm group">
                        <div className="h-80 w-full">
                            <img alt="Creative Styling" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" data-alt="Intricate braided updo with tiny floral accessories on blonde hair, romantic and ethereal visual style" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3w3ZaY_HlgYx7etBl8qmb7CD8stA-tfWHB7KNgkjKcvDPdjAtr8miybhfYRZNMu8nxmO75NT8E7DwocknSqjK4zGtcH7WW-bzHDOrUAc7kXjC3WTy_GVRWAltnI0b6JrJPQSBOJ-_ntFZ-vycwQ9jcSFl6g8eQPsJO23UUyt7I5FwNqcdD5jvjxRvCHuPxit1okwMYtnA6ayu-VA0QfxDy_BpWlzGcvCgF1UlETRttmqrIfRv8nMpQLZaL22NBm4w97tQmIUtKY0" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h4 className="text-white font-headline text-xl">Hair Styling</h4>
                            <p className="text-stone-300 text-xs mt-2 uppercase tracking-widest">Artistic Updos</p>
                        </div>
                    </div>
                    {/* Hair Coloring*/}
                    <div className="relative overflow-hidden rounded-xl bg-surface-container shadow-sm group">
                        <div className="h-80 w-full">
                            <img alt="Expert Coloring" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" data-alt="Professional hair colorist applying balayage technique with vibrant caramel and honey tones on long wavy hair" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJKmjtLWG7GoqbY-rc5sGVLBYAp0pTnEp2vBAfisEIVsk0p8ze41Kj8Ep-Kkz6O_H6ReOaAW50l2v3is3wygyZft0-E0DFDzeLu0MjFtBRnQS4cYTNocskKTDS0tFuucBUPC1QNfVofE_Pe7ZhGhfH-NDGyH0pNdX0YDCBIgi_eU-U-D70_fM4pZJCPBRHf9_c5-7mLTISwJQ5w_1wN4CvFiDlw3USkJQShoA6EzbOK4qQnggfViNtfCkFPXZrcXEv37O_nEWar2E" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h4 className="text-white font-headline text-xl">Hair Coloring</h4>
                            <p className="text-stone-300 text-xs mt-2 uppercase tracking-widest">Vibrant Tones</p>
                        </div>
                    </div>
                    {/* Hair Straightening*/}
                    <div className="relative overflow-hidden rounded-xl bg-surface-container shadow-sm group">
                        <div className="h-80 w-full">
                            <img alt="Hair Straightening" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" data-alt="Ultra-sleek, glossy straight hair cascading down a model's back, reflecting light with mirror-like shine" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDewbPnRd35IOVaaMGIfoYMLv4CFhBxbqYHKwbL1FEAvTY6N8SD51-Fx8MVyZPwDMlOFgKS7ww3lKYAC5IDkIaQnJUTbvyOzhEndWkeP4OQM0FyNQjjFMAPifIm9p-RUjzpgcbaoivtYY5ISaJQhzE5Hcx53x51ILFB7bhYC3y_Y8T3dQhqRabpi4ZduGJnxtZiNbN4CToohF2h6fJ9fsWbsvHLXwWbH6VIZfkc6PXnz51pYz9MN1LO95AI1D9QCg-upDskY9ntulA" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h4 className="text-white font-headline text-xl">Straightening</h4>
                            <p className="text-stone-300 text-xs mt-2 uppercase tracking-widest">Sleek &amp; Smooth</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* Beauty & Wellness Services*/}
        <section className="bg-surface-container-low py-24 px-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center">
                    <h2 className="font-headline text-4xl text-on-surface mb-4 italic">Indulgent Wellness</h2>
                    <p className="text-on-surface-variant max-w-2xl mx-auto">Nurture your skin and soul with our range of essential beauty treatments, from revitalizing facials to meticulous nail care.</p>
                </div>
                {/* Bento Style Grid for Beauty Services*/}
                <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">
                    {/* Facial (Large)*/}
                    <div className="md:col-span-3 lg:col-span-4 bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10">
                        <div className="h-64 rounded-lg overflow-hidden mb-6">
                            <img alt="Facial Treatment" className="w-full h-full object-cover" data-alt="Relaxed woman receiving a rejuvenating facial mask treatment with cucumber slices on eyes in a serene spa setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEY_DgoKNLR7o_ePCMnEwvhDSCmSYvXNnOvZbNjJTh4QtbN7PhINjvH4dtm9pU_Fa051qy5qUY5MxZ2iW7htoYAslrZqZwewmaTTC6eckJkvBb7wcYZqWY-FThEFvJcs26aV7mWS8n6JqrVs7kAzYM8ZDvnASpF78XuWi9N15u_ogGNL7ndBrIgm4xggBB59GzDs3ik2QtaSw2S-2R5TqS92rtyrp_yP3RWTILKTRRF_j0LRtuKOhWbQPcW9UkUwWbPeahB-ICGzM" />
                        </div>
                        <h4 className="font-headline text-xl mb-2">Luxury Facial</h4>
                        <p className="text-sm text-on-surface-variant">Rejuvenating treatments tailored to your skin type using organic premiums.</p>
                    </div>
                    {/* Threading (Small)*/}
                    <div className="md:col-span-3 lg:col-span-4 bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10 flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-on-secondary-container">face</span>
                            </div>
                            <h4 className="font-headline text-xl mb-2">Threading</h4>
                            <p className="text-sm text-on-surface-variant">Expert brow shaping and facial hair removal with precision threadwork.</p>
                        </div>
                        <div className="mt-8 pt-8 border-t border-surface-variant">
                            <span className="text-secondary font-medium uppercase tracking-widest text-[10px]">Precision Care</span>
                        </div>
                    </div>
                    {/* Waxing (Small)*/}
                    <div className="md:col-span-3 lg:col-span-4 bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10 flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-on-primary-container">spa</span>
                            </div>
                            <h4 className="font-headline text-xl mb-2">Smooth Waxing</h4>
                            <p className="text-sm text-on-surface-variant">Gentle yet effective hair removal for silky smooth, lasting results.</p>
                        </div>
                        <div className="mt-8 pt-8 border-t border-surface-variant">
                            <span className="text-primary font-medium uppercase tracking-widest text-[10px]">Sensitive Formula</span>
                        </div>
                    </div>
                    {/* Manicure (Wide)*/}
                    <div className="md:col-span-3 lg:col-span-6 bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10 flex flex-col md:flex-row gap-6">
                        <div className="md:w-1/2 h-full min-h-[200px] rounded-lg overflow-hidden">
                            <img alt="Manicure" className="w-full h-full object-cover" data-alt="Close-up of elegantly manicured hands with soft nude polish holding a white silk ribbon, soft editorial lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCargLY8S9hszmYEuzYh-5cKClWBglBkmmYz1a5miFUPmTvi7iJVb1E5KeC3hKq6OiVTkEcELV44mmzcPjGMKU-Z4UCYFhZB6VMrkqfnRYX_5UYH0xuIz07bvunyIgZs_X1RFDEvW6AsXRMpTRFHphU3klN9stMuyNDjJgtqJCoCqfHcKlRKX7A7ST173d1DMNFiCUR2-fUJwp_ftkOc1YgqihRVq4Q_HbVng-SrlHUnIix6P-sYxsLTvUWKBi58C3h15sSlFd73xY" />
                        </div>
                        <div className="md:w-1/2 flex flex-col justify-center">
                            <h4 className="font-headline text-xl mb-2">Signature Manicure</h4>
                            <p className="text-sm text-on-surface-variant mb-4">Complete nail shaping, cuticle care, and designer polish application.</p>
                            <span className="text-secondary font-semibold">Artistic Finish</span>
                        </div>
                    </div>
                    {/* Pedicure (Wide)*/}
                    <div className="md:col-span-6 lg:col-span-6 bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10 flex flex-col md:flex-row gap-6">
                        <div className="md:w-1/2 h-full min-h-[200px] rounded-lg overflow-hidden order-last md:order-first">
                            <img alt="Pedicure" className="w-full h-full object-cover" data-alt="Soothing foot spa treatment with rose petals in warm water and soft towels in a luxury spa environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRDcJqa6ra5iiOUhIQbWV09VELoio4226jGJCQgj0H-RMX96FE2EU3ETHwM2GH-75xCPcd7573Q8qCfI8-cWGVNO1-iyV2uscs7ghUa4Mx-o8I2VDXQta1aKTnDp37xO9qS_LNhRbeAZ9G0qfzoS7AyuUcWhfYMCMPpfKJTY7G1U5L_zsphV8en_E0BPUnCj6N97A_bGWhaFeCz4nmlGtcqk7oAVNml5nrhh5Qu9XsqN4_oLmqVAcIsv1w3nBAHi6RrD4Uh3bXzAg" />
                        </div>
                        <div className="md:w-1/2 flex flex-col justify-center">
                            <h4 className="font-headline text-xl mb-2">Spa Pedicure</h4>
                            <p className="text-sm text-on-surface-variant mb-4">A relaxing soak followed by meticulous grooming and tension-relief massage.</p>
                            <span className="text-primary font-semibold">Ultimate Comfort</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* CTA Section*/}
        <section className="py-24 px-8 text-center bg-white">
            <div className="max-w-3xl mx-auto space-y-8">
                <h2 className="font-headline text-4xl md:text-5xl text-on-surface">Ready to Shine?</h2>
                <p className="text-on-surface-variant text-lg">Book your preferred service today and experience the New Jashmine difference in beauty and care.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button className="bg-primary text-white px-10 py-4 rounded-full text-lg font-medium hover:bg-on-primary-container transition-all shadow-xl">
                        Schedule an Appointment
                    </button>
                    <button className="bg-surface-container-high text-on-surface px-10 py-4 rounded-full text-lg font-medium hover:bg-surface-container-highest transition-all">
                        View Price List
                    </button>
                </div>
            </div>
        </section>
    </>)
}