import { useEffect, useRef, useState } from "react"
import { LinkButton } from "../ui/Button"
import { useAuth } from "../../hooks/useAuth"
import { toast } from "sonner"
import { useNavigate } from "react-router"
import { FaRegUserCircle } from "react-icons/fa"

export default function ProfileDropdown() {
    const [open, setOpen] = useState<boolean>(false)
    const dropdownRef = useRef<HTMLDivElement | null>(null)
    const navigate = useNavigate()

    const { logoutUser, loggedInUser } = useAuth()

    const handleLogout = async () => {
        try {
            await logoutUser()
            navigate("/login")
        } catch (exception: any) {
            console.log(exception?.message)
            toast.error(exception?.status || "Unable to logout now", {
                description: exception?.message || "Error while logging out. Please try again later..."
            })
        }
    }

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    return (<>
        <div className="relative" ref={dropdownRef}>

            {/* Profile Image */}
            <div
                onClick={() => setOpen(!open)}
                className="w-8 h-8 rounded-full overflow-hidden cursor-pointer flex justify-center items-center"
            >
                {loggedInUser?.image?.optimizedUrl ? (
                    <img
                        alt="Manager Portrait"
                        className="w-full h-full object-cover text-outline"
                        src={loggedInUser?.image?.optimizedUrl || "/src/assets/icons/account_circle.svg"}
                    />
                ) : (
                    <FaRegUserCircle className="text-outline hover:text-primary h-6 w-6" />
                )}

            </div>

            {/* Dropdown */}
            {open && (
                <div className="absolute right-0 mt-3 w-48 bg-white rounded border border-gray-200 shadow-lg z-50">

                    <LinkButton
                        to="/profile"
                        className="block w-full px-4 py-2 text-sm hover:bg-gray-100"
                        title="View Profile"
                    />

                    <LinkButton
                        to="/change-password"
                        className="block w-full px-4 py-2 text-sm hover:bg-gray-100"
                        title="Change Password"
                    />

                    <button
                        onClick={handleLogout}
                        className="w-full  border-t-gray-200 border-t text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
    </>)
}