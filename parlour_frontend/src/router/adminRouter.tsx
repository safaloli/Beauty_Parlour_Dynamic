import BookingsPage from "../pages/admin/bookings/BookingsPage";
import BridalPackagesPage from "../pages/admin/bridalPackages/BridalPackagesPage";
import AdminDashboard from "../pages/admin/dashboard/AdminDashboard";
import ErrorPage from "../pages/admin/errors/ErrorPage";
import GalleryPage from "../pages/admin/gallery/GalleryPage";
import UserLayout from "../pages/admin/layout/UserLayout";
import MessagesPage from "../pages/admin/messages/MessagesPage";
import OffersPage from "../pages/admin/offers/OffersPage";
import PricingPage from "../pages/admin/pricing/PricingPage";
import ReviewsPage from "../pages/admin/reviews/ReviewsPage";
import ServicesPage from "../pages/admin/services/ServicesPage";
import SettingsPage from "../pages/admin/settings/SettingsPage";
import TrainingPage from "../pages/admin/training/TrainingPage";

export const adminRouter = [
    {
        path: "/admin",
        element: <UserLayout />,
        children: [
            { path: "dashboard", element: <AdminDashboard /> },
            { path: "gallery", element: <GalleryPage /> },
            { path: "offers", element: <OffersPage /> },
            { path: "services", element: <ServicesPage /> },
            { path: "bridal-packages", element: <BridalPackagesPage /> },
            { path: "training", element: <TrainingPage /> },
            { path: "pricing", element: <PricingPage /> },
            { path: "bookings", element: <BookingsPage /> },
            { path: "reviews", element: <ReviewsPage /> },
            { path: "messages", element: <MessagesPage /> },
            { path: "settings", element: <SettingsPage /> },
            { path: "*", element: <ErrorPage code={404} isAdmin={true} /> }
        ]
    }
]