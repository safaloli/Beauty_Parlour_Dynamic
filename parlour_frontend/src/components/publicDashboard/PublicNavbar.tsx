import { PublicNavLinkBtn } from "../ui/Button";

export default function PublicNavbar() {
    return (<>
        <header className="bg-white/80 backdrop-blur-xl fixed top-0 w-full z-50 shadow-sm">
            <nav className="flex justify-between items-center px-8 py-4 w-full max-w-screen-2xl mx-auto">
                <div className="font-noto-serif text-2xl italic text-primary">
                    Ethereal Atelier
                </div>
                <div className="hidden md:flex items-center space-x-8 font-noto-serif text-sm tracking-wide">
                    <PublicNavLinkBtn
                        to="/"
                        title="Home"
                    />
                    <PublicNavLinkBtn
                        to="/about-us"
                        title="About"
                    />

                    <PublicNavLinkBtn
                        to="/services"
                        title="Services"
                    />
                    <PublicNavLinkBtn
                        to="/bridal"
                        title="Bridal"
                    />
                    <PublicNavLinkBtn
                        to="/training"
                        title="Training"
                    />
                    <PublicNavLinkBtn
                        to="/gallery"
                        title="Gallery"
                    />
                    <PublicNavLinkBtn
                        to="/contact-us"
                        title="Contact Us"
                    />
                </div>
                <button className="bg-primary text-white px-6 py-2 rounded-full font-medium transition-transform hover:scale-105">
                    Book Appointment
                </button>
            </nav>
        </header>
    </>)
}