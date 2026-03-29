export default function GalleryPage() {
    return (<>
        {/*} Hero Title Section */}
        <header className="max-w-7xl mx-auto px-6 py-16 text-center">
            <span className="label-md uppercase tracking-[0.3em] text-secondary font-bold mb-4 block">The Art of Beauty</span>
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary mb-6 leading-tight">Our Makeup Work</h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
                Explore our professional bridal and beauty makeup work, where every stroke is a masterpiece of elegance.
            </p>
        </header>
        {/*} Category Filters */}
        <section className="max-w-7xl mx-auto px-6 mb-12">
            <div className="flex flex-wrap justify-center gap-3">
                <button className="px-6 py-2 rounded-full bg-primary-container text-on-primary-container font-semibold transition-all duration-300">All Work</button>
                <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant hover:bg-primary-container transition-all duration-300">Bridal Makeup</button>
                <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant hover:bg-primary-container transition-all duration-300">Party Makeup</button>
                <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant hover:bg-primary-container transition-all duration-300">Engagement Makeup</button>
                <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant hover:bg-primary-container transition-all duration-300">Hair Styling</button>
                <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant hover:bg-primary-container transition-all duration-300">Training Work</button>
            </div>
        </section>
        {/*} Main Gallery Grid */}
        <section className="max-w-[1400px] mx-auto px-6 pb-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Card 1 */}
                <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest editorial-shadow transition-transform duration-500 hover:-translate-y-2">
                    <img alt="Bridal Work" className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" data-alt="close-up of elegant South Asian bridal makeup with intricate gold jewelry and soft warm lighting on smooth skin" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpPsGRPG1vEwg-WdyXIPBBTeRJ4h3QPQeC7UdFaDwPG3UCkf6WB7RKcfV5MOe64GbSQaomfRffFSuQBiH1NpJVnaq_Gb7EgdOtHGqexVAWAMFF9i5PU5LVD1H3JMx7FrHtn1KwNiJCc6U8K-bo3GGYv20X4OVv9aWx3PUBx9__BWfCqy3YDVqqn2H6OIrk9jZv6CIXMgUM5P0vUtHISo5Ic4mB3IstWeCqqS7rlm1XkGpBgb_mgrBpRdBNll8cDg39NhQk7fwvJZk" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-headline text-xl italic">Bridal Elegance</p>
                    </div>
                </div>
                {/* Card 2 */}
                <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest editorial-shadow transition-transform duration-500 hover:-translate-y-2 lg:mt-8">
                    <img alt="Party Work" className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" data-alt="dramatic professional evening makeup with shimmering eyeshadow and bold red lips against a neutral background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUF1d0FHhcz9RXfhpqY_PsqytEG0LIiWdRgF2PeVnArNYn570n5804r3fs4zCkOSMSo6magvB5mOmPScF3Gn8rEjrRAdIkP1pPsHkEadsutQWh1zdHzwGCEhFPlKxqwn05LclQecHmEgL8x4oVd9tqJIaRDpsDYBDz7IJI59WHTL9na2BP6bwdDNu6IWHN0W3wh6mWHR5jMi_YrHDk_ntAe123oZ8gbLj2H2XdHiK6nrfLk0q_a7OgndrP_rSvzLwiZjvN2jVy1ac" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-headline text-xl italic">Glamorous Night</p>
                    </div>
                </div>
                {/* Card 3 */}
                <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest editorial-shadow transition-transform duration-500 hover:-translate-y-2">
                    <img alt="Hair Styling" className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" data-alt="close-up of professional hair styling with soft waves and delicate floral hair accessories for an engagement look" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv0AKCokfwhwyqrVrr4SZ8I_JoiOsWosR6z7_r-T-0iWoYNVbKjtdna9_NUpwf7KPTT4sCU67z2ZY7R2OXWS6gFSCASTkUDzS5zrhEJPexcD6yk5BN0JO4x2QxYm-QVJWInmL6EWuOvf2NAalTY0SdNVuMzeRorhkrrVrDjhpbbQa2OImw-Nm53k3yW220Ikjkv7e47jSwFj6Ak2_-vIihahnNIK6FOCxxZ5o8MJ4u5zYIToznCSd6M31ISDkV04jCO66rHrn-GsA" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-headline text-xl italic">Floral Braids</p>
                    </div>
                </div>
                {/* Card 4 */}
                <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest editorial-shadow transition-transform duration-500 hover:-translate-y-2 lg:mt-8">
                    <img alt="Training Work" className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" data-alt="artistic makeup artistry with vibrant colors and precise lines showcasing professional training center excellence" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAeSyB-aCX3nwoxEpw-log4Uqujd24uoFo5aV5deEQGjkyhTtIVmVKIvPblVJRuj-PSbwxJzXa_eodW2De2sxZehJ6qvOZznQVyelCpcvrALdPpoy0vE5lc1iT7wJOUtMEi7DgJQt5r4XmI_iYeFIXNWVJjCHapNIjBUpcN2nXuhe3FM9KfvC4WLK-txjcVfXdXo_mKLVUelk145h4EcTjYgf-7SG4aVU_iHTgpX-5TJT87HJJ3bykv_IsgdYcvqCfqecMRC6B2qM" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-headline text-xl italic">Academy Focus</p>
                    </div>
                </div>
                {/* Card 5 */}
                <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest editorial-shadow transition-transform duration-500 hover:-translate-y-2">
                    <img alt="Bridal Work" className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" data-alt="radiant bridal glow with minimalist makeup and traditional heavy jewelry highlight on clear skin" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLj4UOPcXe4LZScxPq82fiLaZEcC4l5HgNyfbaCEAJbklJGB47UniO6s9pP_sRlj17Cmx-edsAtXGxwMuOy_KFrQ9vq50HbFXRw2pKs2UKDjk6WUddPVD6n33vLM7wI-ZEjHYA15Cv4nM75kCYBmZTPVbgJABr0HCE5Ay0vrFgP-B8kXtpXkh0a9gd-7WL9Z1ktJ8S_0hFpT3uj0CKKjAIQD-l9KGuLNBzD2uI-vMmmL2WmkdeSSdTdomqNTJt92_m7PDCifBXdHI" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-headline text-xl italic">classNameic Radiance</p>
                    </div>
                </div>
                {/* Card 6 */}
                <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest editorial-shadow transition-transform duration-500 hover:-translate-y-2 lg:mt-8">
                    <img alt="Artistry" className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" data-alt="top view of organized professional makeup palette with diverse skin tones and vibrant blush colors" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnvgtoV3IH-f_oJe9ea_Ke9fiVrsNcc9dUi5Ry01CnacdpRpLfFvbF65wMP_UQLLcD10gg_WVSRF5pa5PBpFGlHYX8W3yv0aJvZuRAXujEv10yJUWHLu38Qez90kt3epyXuRgeWrUTaHzDhD4cOwwQrRvOllL1D3KdfXFYvPfcGpT4e4nit4kmpkKh8wjeMycxZCtS698lzrXtxGf65zMS_NXr7D9TPJ9IYFtdov4QnFH_-kRvTJjvac00mr6ZLhyun00sbqSDV-k" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-headline text-xl italic">The Palette</p>
                    </div>
                </div>
                {/* Card 7 */}
                <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest editorial-shadow transition-transform duration-500 hover:-translate-y-2">
                    <img alt="Engagement Work" className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" data-alt="side profile of a woman with sophisticated bun hairstyle and clean makeup for a corporate event" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTvLmPY7foBPypqaNQ8YY3NZphn8KiazSxfaFRkzfBgYkrc2nIqTyNHMkDs919KpKpYgFFYj5j3UmOcLVTpmzKVDsIHpnH5AtXD9I8aVUl6t24CTgHpbwZWtpRQ9zvcAqRXjQf_8fTmnhn5E2nAVbIOh34ZAFL4geM-_s1Mzw3-bIAaICohQEYdcerX1cKo9sADcjJESKreoXC2uIv6jV-xg8tsSuTRdzRopuGEOgk3dtWjYZa6Bxosd3RQfNcIcHf6ZI61Go4RFM" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-headline text-xl italic">Sleek Sophistication</p>
                    </div>
                </div>
                {/* Card 8 */}
                <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest editorial-shadow transition-transform duration-500 hover:-translate-y-2 lg:mt-8">
                    <img alt="Editorial Work" className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" data-alt="high-fashion editorial makeup with metallic highlights and bold structural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDix_wbdl6dEfRiQL-OyN2X8nrdYMsORIyEAWGiD48gATZWaOKlag3FtIvnfxqxA75SN2jIcw3uwML2u2d_SwlYwCqssJJakoevMp3haXKsbBjyu8JULvsz2juwIATw8FfKm6iyC_GxHuAb5sftvWvzQ9LEzjsVj9sUfeBEHYLX7-m8oZs4dADFBlipq2VHuAA3OHLiuOru1BYJ8tti9f5vbir38FWYaxbSiivzDahy0y2YMgCLgNTSHpI5CzDB5umTHnezPkGN2hc" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <p className="text-white font-headline text-xl italic">Fashion Forward</p>
                    </div>
                </div>
            </div>
            <div className="mt-20 text-center">
                <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-semibold editorial-shadow hover:scale-105 transition-all duration-300">
                    View Full Gallery
                </button>
            </div>
        </section>
        {/*} Instagram Section */}
        <section className="bg-surface-container-low py-24 rounded-t-[4rem]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <img alt="Instagram Icon" className="w-8 h-8" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBggy5jXbi6rU-vmF4P6O44OdcM-n0blb3IqQ6t8a0M6eYg8R5H4E0TKNdoHr9jlkhnhr67zr4VDNLvzLBPOoSrybyjAo01wksie0a60LGvYYgLUPkbGNgUqoCz7hqzYPJpocvpbZYHbZqqC0NEmW_qFA_OdxUDr3Lefpz-uKUGtPvvGaDFeWPjXnEiAgKi-YrwelNx8qbJq-38Azx-vnfOEMiSIB0PYwGOltjyPUA3wPdnVnFF0n-V6nhmQKWx5BcO2WbFYUQKavs" />
                            <span className="label-md uppercase tracking-[0.2em] text-secondary font-bold">@newjashmine_beauty</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4">Follow Our Work on Instagram</h2>
                        <p className="text-on-surface-variant font-light">See our latest beauty and bridal makeup updates daily in real-time.</p>
                    </div>
                    <button className="bg-surface-container-lowest text-primary border border-primary/20 px-8 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-primary hover:text-white transition-all duration-300">
                        Follow on Instagram
                    </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {/* Insta 1 */}
                    <div className="aspect-square relative group cursor-pointer overflow-hidden rounded-lg">
                        <img alt="Instagram Post" className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" data-alt="instagram post square image showing detailed eye makeup with glitter and long lashes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeZHzocc6piBRyyxfk6zesjugoyORk6smI3nNrv_4JGfnQyO1npbBigA_aXiRagbxc0-5CvU300RxDKC-9RVi6geB-Rijq-3hlhCEP64qc9vgQkXyRCA4YU2ewQ1kBTz03ta4hqERtga6Gwh62_IwrnY0tblppua51rFcHgK0C72OVO_piarBT3q591Avpui27qlT5zCTAc9ArGiaTyVT2FQ9-k9N94eSyYk6SX6MB2qYE5ZAjg65Sh8ZTQSqokGpzUb5XEe5Ds2U" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-3xl" >favorite</span>
                        </div>
                    </div>
                    {/* Insta 2 */}
                    <div className="aspect-square relative group cursor-pointer overflow-hidden rounded-lg">
                        <img alt="Instagram Post" className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" data-alt="instagram post square showing professional makeup brushes organized on a luxury marble vanity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANHopQI9Kez-8XOJdgrGYXvHaNEtVxbwecMvJ3KoMFWwBD1_MRLd-wuBQGfYzzvJb1vdklMzaCRqMmnxkABhePdFZtneSlpBcc-gqRsCrBvbuLgItsaJ6DpjIGSQhM0vDEtiHj03J_2MLorScW2HeBr9xhTCUMTOgxuHbN3H5Wkpqd3hcEgRGYnGRn4YwJ7cpvVtMahpoqRKFSttq3o843FiERf9twnCwuqMqc3gmKVFvZfYWq8V-h44PRDCaougGibGQCH1Bb_O8" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-3xl" >favorite</span>
                        </div>
                    </div>
                    {/* Insta 3 */}
                    <div className="aspect-square relative group cursor-pointer overflow-hidden rounded-lg">
                        <img alt="Instagram Post" className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" data-alt="instagram post square featuring a smiling bride in traditional red outfit with full makeup" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIr_RxrC8TCBj25Mjhqma7JbEkvAIRDoF3q2hVeAWk1dyEnY9M_Zg80JpGLm2MTrGnys-WdcN0oDUFHsQHiSwjfWbSJHijvDzdark2BDVsEcK2-I6Ch3P92TlARQBGfGyyytlYibt6Dy63h8wyR41DtSMBxZW0pUsRrClusMvQjOOfWkKBZlsBmLS5LUYgngBI6U5_uBZ7OzsZDNhATxNT4aUdK77g40x6dBLNt4ZXmzRiTCrtXrZQ6UZS7DtTZp7XvIzcJ-SYTuU" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-3xl" >favorite</span>
                        </div>
                    </div>
                    {/* Insta 4 */}
                    <div className="aspect-square relative group cursor-pointer overflow-hidden rounded-lg">
                        <img alt="Instagram Post" className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" data-alt="instagram post square showing artistic lipstick swatches on a pale surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwph0zEu_RqRxK1j76H1xsTeTx6nIVHU7WoKrk4O6E6fhEy5wnixVwK-0Rg8jFN2HPMD67uCzcVdpJ8oMczJM6594GJAVeXwNGmfeLzcwA6tngj5swHFC4DlM7pEzHijgwN4laqfnu0pQwdNxMiyfG2uTPDN5FISaZkGvnzqJeV2MHBMuBoGSg1nswMnVsuDS7Aumxxo0Njm1bDJWcZJ7gv8t10drHADwOQU8i1q0g3dJuLRCsW227H0Q33QGibxG8gUOqbaaZ6y0" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-3xl" >favorite</span>
                        </div>
                    </div>
                    {/* Insta 5 */}
                    <div className="aspect-square relative group cursor-pointer overflow-hidden rounded-lg">
                        <img alt="Instagram Post" className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" data-alt="instagram post square showing a luxury cosmetic product photoshoot with soft focus background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYKsyY2KKHsJuyVm8FCZGooFqS7UMImxNhMQAAQyMYNnqsGhvdtMhMiLT2jy71R-5ppF-S-U78rzxypNeaH5g-DSYBq63dywpZFcqZ0BsOwPnZ6NMCKOfYEjoQ_MCVl5zhBRqxzkf90uMIUFtE6r3e5F1hjDDWethYdOMhseBLC6oQFgbjcOQBBz8eB1qXFzfvfzWPdnjmOO2Z1AGEQOTl_ygOCcfTNPtrWPqlJZJdHV0lb3ikUbMA3tBi8EdumTk0clYyWPtuE9g" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-3xl" >favorite</span>
                        </div>
                    </div>
                    {/* Insta 6 */}
                    <div className="aspect-square relative group cursor-pointer overflow-hidden rounded-lg">
                        <img alt="Instagram Post" className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" data-alt="instagram post square featuring close-up of a student performing makeup application in a training session" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9IRlN9qnkSyWJZ_fEOFWOvgUf1_T0pdRKaPTC5yPIbJQjOjI37MZXWKifdzvkhtKCq3o4iP-vOLTO-7Yfq6GfpcgnSRVYVyVTwXysqxudXIv1XUMqVaTP9agCG9FQEQtW6XyL3sGMqd6DqgpMlkQ6eCs0vm1Fa4NtG11JWY_FR33oIFfMqI6xIbsAEfhltF6g5EPP9bO_ZfTmgzOqFGPvI5VQZxph01Gq8AtG8GzXqerZrpDJB6sOrjwfQhqyZDXiOxIa-E-y86g" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-3xl" >favorite</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>)
}