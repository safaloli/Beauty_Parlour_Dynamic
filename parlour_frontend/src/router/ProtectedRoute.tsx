import { Navigate, Outlet } from "react-router"
import { useAuth } from "../hooks/useAuth"

export default function ProtectedRoute() {
    const { loggedInUser } = useAuth()

    if (!loggedInUser) {
        return <Navigate to={'/login'} state={{ fromProtected: true }} replace />
    }

    return (<>
        <Outlet />
    </>)
} 
