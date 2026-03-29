import { Outlet } from "react-router"
import PublicFooter from "../../../components/publicDashboard/PublicFooter"
import PublicNavbar from "../../../components/publicDashboard/PublicNavbar"

export default function PublicLayout() {
    return (<>
        <PublicNavbar />

        <main>
            <Outlet />
        </main>

        <PublicFooter />
    </>)
}