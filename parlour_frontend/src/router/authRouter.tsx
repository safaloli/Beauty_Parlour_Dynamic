import ForgotPasswordPage from "../pages/admin/auth/ForgotPasswordPage";
import LoginPage from "../pages/admin/auth/LoginPage";
import AuthLayout from "../pages/admin/layout/AuthLayout";

export const authRouter = [
    {
        path: "/",
        element: <AuthLayout />,
        children: [
            { path: "login", element: <LoginPage /> },
            { path: "forgot-password", element: <ForgotPasswordPage /> }
        ]
    }
]