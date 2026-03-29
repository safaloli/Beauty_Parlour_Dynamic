export default function TrainingPage() {
    return (<>
        {/* Training Hero */}
        <section className="relative min-h-[870px] flex items-center overflow-hidden px-8">
            <div className="absolute inset-0 z-0">
                <img alt="Professional Beauty Studio" className="w-full h-full object-cover brightness-95" data-alt="Luxurious high-end makeup studio with soft warm lighting, professional mirrors, student practicing makeup on a model, elegant beige and blush tones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvnTsOEdT08zfOaUSu77nwR7NUKGs_RNj1uE8jtmZw9JS5d_FQ757M9nDdD4rgUUKWx0O0KW4qE1Y-kVk0gYRDTXyuO7KJUqC2Q5Nxo578GaFrQUKKAxkMMsdAi1WnR5VAmmipXnQPWhkEMCSx9P2Q_akGIJqFytaESlKjVk7AyNbkEyNK9sN6GikP4Pfvn7uZ98a8iyxmtMvz6jNZbNDoATstHbi4FU5qaz0fpk829JUivVy2ldTug-4pEORgKYLDOfYs0ymSoDE" />
                <div className="absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/40 to-transparent"></div>
            </div>
            <div className="relative z-10 max-w-7xl mx-auto w-full">
                <div className="max-w-2xl">
                    <span className="inline-block label-md uppercase tracking-[0.3em] text-primary font-bold mb-4">The Art of Elegance</span>
                    <h1 className="text-6xl md:text-8xl font-bold text-on-background leading-tight mb-8 font-['Noto_Serif'] tracking-tighter italic">
                        Beauty Training <br />Center
                    </h1>
                    <p className="text-lg md:text-xl text-on-surface-variant mb-10 leading-relaxed font-light">
                        Master the delicate craft of professional artistry in an environment designed for excellence. Your journey to becoming a certified beauty expert begins here at New Jashmine.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button className="bg-primary text-white px-10 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all">Explore Programs</button>
                        <button className="bg-surface-container-lowest text-primary border border-outline-variant/30 px-10 py-4 rounded-full font-semibold hover:bg-surface-container-low transition-all">View Academy</button>
                    </div>
                </div>
            </div>
        </section>
        {/* Course Details Highlights (Bento-ish teaser) */}
        <section className="max-w-7xl mx-auto px-8 -mt-24 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow flex flex-col items-center text-center">
                    <span className="material-symbols-outlined text-secondary text-4xl mb-4" data-icon="schedule">schedule</span>
                    <h4 className="font-headline font-bold text-lg mb-1">Duration</h4>
                    <p className="text-on-surface-variant text-sm">Flexible batches from 3-12 months</p>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow flex flex-col items-center text-center border-t-4 border-primary">
                    <span className="material-symbols-outlined text-primary text-4xl mb-4" data-icon="verified">verified</span>
                    <h4 className="font-headline font-bold text-lg mb-1">Certified</h4>
                    <p className="text-on-surface-variant text-sm">Govt. recognized certifications</p>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow flex flex-col items-center text-center">
                    <span className="material-symbols-outlined text-secondary text-4xl mb-4" data-icon="clinical_notes">clinical_notes</span>
                    <h4 className="font-headline font-bold text-lg mb-1">80% Practical</h4>
                    <p className="text-on-surface-variant text-sm">Hands-on experience with live models</p>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow flex flex-col items-center text-center border-t-4 border-secondary">
                    <span className="material-symbols-outlined text-secondary text-4xl mb-4" data-icon="payments">payments</span>
                    <h4 className="font-headline font-bold text-lg mb-1">Easy Fees</h4>
                    <p className="text-on-surface-variant text-sm">Affordable plans &amp; scholarships</p>
                </div>
            </div>
        </section>
        {/* Courses Section */}
        <section className="max-w-7xl mx-auto px-8 py-32">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                <div className="max-w-xl">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 font-headline leading-tight">Elite Educational Curriculums</h2>
                    <p className="text-on-surface-variant leading-relaxed">Choose from our curated selection of professional courses, tailored to transform novices into industry-leading artists.</p>
                </div>
                <div className="flex gap-2 pb-2">
                    <button className="p-3 rounded-full border border-outline-variant hover:bg-surface-container-low transition-colors">
                        <span className="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
                    </button>
                    <button className="p-3 rounded-full bg-primary text-white hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Course Card 1 */}
                <div className="group cursor-pointer">
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-6">
                        <img alt="Basic Beautician" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Close up of beauty products and skin care tools on a clean white surface with soft morning light and shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUFKTZWD35ppq5h5WHKfuC6_-vVy4Hy2886OaZ6dBL22BvVgE2hVH5CkbL6OwwcbmLlXYtn6lsGDKrG-DYEUqos9ro_u00sqczLCxaD5XxqeM1EXh8vR3dcabN7vJvGWb49KR-PU7KQMEu6ndcmO5_H7waBSdd-L2a7vEHA9OAitXOCMowxTrxT5cpxTrLi24RbX7zCE4lLfhXMRRwiRqmIrN0z0EiVQLI2_1LxXKbN_4-pwWpMcX2FuFWwE6LgJiTFiE-vllPxbA" />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all"></div>
                        <div className="absolute bottom-4 left-4">
                            <span className="bg-surface-container-lowest/90 backdrop-blur px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Level 01</span>
                        </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 font-headline group-hover:text-primary transition-colors">Basic Beautician</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed mb-4">The foundational step into the world of professional skin care and salon essentials.</p>
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                        <span>View Syllabus</span>
                        <span className="material-symbols-outlined text-sm" data-icon="trending_flat">trending_flat</span>
                    </div>
                </div>
                {/* Course Card 2 */}
                <div className="group cursor-pointer mt-8 md:mt-0">
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-6">
                        <img alt="Advanced Beautician" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Professional beauty technician applying a facial treatment, detailed view of skin and products with elegant aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1yVDZrgK8Qx505w4jE5JkMiIEYxChgEXDXD3OJE64EiL_9byjgH0BzBFWFsc25y9gsnSbseTijBC6t-4IpnUxntSGzTssJPyxLkuUn9EQBskXmQBOcF2zA0yOzeVYikiHL4qocrYCuAQNRERIY0lqugy5nMp9wQOXxZ4fLvjj7mTnG3hnIlU9BvVKsQrF5ZiEGXWNqGOyZoatknCVeM6d5xDzQCusEDNymDiAwBCyIeJW28uP0JhYN7VNllz_7TaccKLNf2bZ3Cw" />
                        <div className="absolute bottom-4 left-4">
                            <span className="bg-primary/90 text-white backdrop-blur px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Best Seller</span>
                        </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 font-headline group-hover:text-primary transition-colors">Advanced Beautician</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed mb-4">Mastering high-tech treatments, advanced chemical peels, and salon management.</p>
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                        <span>View Syllabus</span>
                        <span className="material-symbols-outlined text-sm" data-icon="trending_flat">trending_flat</span>
                    </div>
                </div>
                {/* Course Card 3 */}
                <div className="group cursor-pointer">
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-6">
                        <img alt="Bridal Makeup" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Close up of a bride getting her makeup done, soft focus on the veil and jewelry, warm golden lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPE7bsJ6awapNuLLidgxUsbH1iYElQjBf7BwzdQmslL55es5JTKMa-K3x3yj9FQZKuX4FZfDH8wndJ_g_9w8a8gi6HEKI3vpf--t1tI5Tsry13_4qEybgsqc81tEI4QSltZtonpSdWZ9l6O0VcUUJug-CUmk84HFSEybtlS6AUZHOyKP4Xf1aIVmQkaEb1i-2kxEn6KbQeoZ49v_1Jti2qhrwvNBTYpE6UHQai_Xylk8yvYfuLtoxSVR4o6zwYDa9t7o9LkLAp9zI" />
                        <div className="absolute bottom-4 left-4">
                            <span className="bg-secondary/90 text-white backdrop-blur px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Premium</span>
                        </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 font-headline group-hover:text-primary transition-colors">Bridal Makeup Training</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed mb-4">Specialized techniques for long-lasting, camera-ready bridal transformations.</p>
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                        <span>View Syllabus</span>
                        <span className="material-symbols-outlined text-sm" data-icon="trending_flat">trending_flat</span>
                    </div>
                </div>
                {/* Course Card 4 */}
                <div className="group cursor-pointer mt-8 md:mt-0">
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-6">
                        <img alt="Hair Training" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Hair stylist working on a complex updo hairstyle, focus on the texture of the hair and professional tools" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBW8ZFpm9Zt5m1e0UYSzZ7p74EZB9tUoTGNSP1EuLRxhZFajPVeg8QTjsUzioEVQPEFXloeliuObba9aMWdDSi9NfNZH8zkpD15268skmTw-9eZ-SflYzgRA6qBe7DXGSZY7bBIH3gIUmPXYcjE7lYRyfnjmYDu6PekeO0EL_yoBP1mgSSzDhe2hbiX15tnS0EQO-HzDFsrSzSuIYtP37xhudIarpVHLFUHW0kFcLF7O1v2L8CXI1jCxgXy3alZ28SHuPzRYaqdKjs" />
                        <div className="absolute bottom-4 left-4">
                            <span className="bg-surface-container-lowest/90 backdrop-blur px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Specialist</span>
                        </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 font-headline group-hover:text-primary transition-colors">Hair Training</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed mb-4">Comprehensive styling, cutting, and coloring techniques for all hair types.</p>
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                        <span>View Syllabus</span>
                        <span className="material-symbols-outlined text-sm" data-icon="trending_flat">trending_flat</span>
                    </div>
                </div>
            </div>
        </section>
        {/* Admission Form Section */}
        <section className="max-w-7xl mx-auto px-8 py-24 mb-20">
            <div className="bg-surface-container-low rounded-xl overflow-hidden flex flex-col lg:flex-row editorial-shadow">
                <div className="lg:w-1/2 p-12 lg:p-20">
                    <h2 className="text-4xl font-bold font-headline mb-6 text-on-background">Begin Your Artistry Journey</h2>
                    <p className="text-on-surface-variant mb-10 leading-relaxed">Fill out the application below to secure your seat in our upcoming cohort. Our academic advisors will contact you within 24 hours to schedule a campus tour.</p>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-primary ml-1">Full Name</label>
                                <input className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 text-on-surface" placeholder="e.g. Elena Jashmine" type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-primary ml-1">Phone Number</label>
                                <input className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 text-on-surface" placeholder="+1 (234) 567-890" type="tel" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-primary ml-1">Select Course</label>
                            <select className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 text-on-surface appearance-none">
                                <option>Advanced Beautician (Recommended)</option>
                                <option>Basic Beautician</option>
                                <option>Bridal Makeup Training</option>
                                <option>Hair Training</option>
                            </select>
                        </div>
                        <div className="pt-4">
                            <button className="w-full md:w-auto bg-primary text-white px-12 py-5 rounded-full font-bold shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-3" type="button">
                                Submit Application
                                <span className="material-symbols-outlined" data-icon="send">send</span>
                            </button>
                        </div>
                    </form>
                </div>
                <div className="lg:w-1/2 relative min-h-[400px]">
                    <img alt="Admissions" className="absolute inset-0 w-full h-full object-cover" data-alt="An elegant classNameroom setting with modern beauty stations and focused students, light and airy atmosphere with luxury decor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMemQRBhmJYE2vbaM8SpVlBoWBMUUHnq2FaRC-a2FwAZXCbtCmCvCrQa_vFHuuWRw7RLYCbyn24LIQjjVQMu8Xts-9p24sP8omBujpCtp1VSYzxb4rXh9zeHCyhPIdI-jUnT5JQRrwsKB__XEm6QBD2yS5ktVXh5P10lSGBf2z8UAPrKur05r6LVioE84kgshGd5_dZXlG5ePxeo2Uu5ZUZLz7KnwCX4a_vxpyL1oUH2MTJwuAbIy9N50qJU8KyhyNYwEn8nshaX0" />
                    <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
                </div>
            </div>
        </section>
    </>)
}