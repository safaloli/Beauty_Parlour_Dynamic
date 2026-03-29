import { createBrowserRouter, RouterProvider } from "react-router";
import ErrorPage from "../pages/admin/errors/ErrorPage";
import { adminRouter } from "./adminRouter";
import { authRouter } from "./authRouter";
import { publicRouter } from "./publicRouter";

const router = createBrowserRouter([
    ...authRouter,
    ...adminRouter,
    ...publicRouter,
])

export default function RouterConfig() {
    return (
        <>
            <RouterProvider router={router} />
        </>
    )
}