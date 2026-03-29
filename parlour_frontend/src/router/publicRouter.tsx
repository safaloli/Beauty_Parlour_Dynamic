import ErrorPage from "../pages/admin/errors/ErrorPage";
import PublicLayout from "../pages/admin/layout/PublicLayout";
import AboutPage from "../pages/public/AboutPage";
import BookingPage from "../pages/public/BookingPage";
import BridalPage from "../pages/public/BridalPage";
import ContactPage from "../pages/public/ContactPage";
import GalleryPage from "../pages/public/GalleryPage";
import HomePage from "../pages/public/HomePage";
import ServicesPage from "../pages/public/ServicesPage";
import TrainingPage from "../pages/public/TrainingPage";

export const publicRouter = [
    {
        path: "/",
        element: <PublicLayout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "about-us", element: <AboutPage /> },
            { path: "services", element: <ServicesPage /> },
            { path: "bridal", element: <BridalPage /> },
            { path: "training", element: <TrainingPage /> },
            { path: "gallery", element: <GalleryPage /> },
            { path: "contact-us", element: <ContactPage /> },
            { path: "booking", element: <BookingPage /> },
            { path: "*", element: <ErrorPage code={404} /> }
        ]
    }
]