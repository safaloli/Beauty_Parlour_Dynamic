import { useEffect, useState, type ReactNode } from "react";
import { AuthContext, type IUser } from "../AuthContext";
import axiosInstance from "../../config/axios.config";
import Cookies from "js-cookie";
import type { ICredentials } from "../../components/auth/LoginForm";

export default function AuthProvider({ children }: Readonly<{ children: ReactNode }>) {
    const [loggedInUser, setLoggedInUser] = useState<IUser | undefined | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)

    const loginUser = async (data: ICredentials) => {
        const response = await axiosInstance.post(
            '/auth/login',
            data,
            { withCredentials: true }
        )
        Cookies.set("at_parlour", response.data.token, {
            expires: 1,
            secure: true,
            sameSite: "Lax"
        })

        return await getLoggedInUser()
    }

    const getLoggedInUser = async (): Promise<IUser | undefined> => {
        try {
            const token = Cookies.get("at_parlour")

            if (!token) {
                setLoggedInUser(null)
                setIsLoading(false)
                return
            }
            const userDetailResponse = await axiosInstance.get('/auth/me', {
                headers: {
                    Authorization: "Bearer " + token
                }
            })
            setLoggedInUser(userDetailResponse.data)

            return userDetailResponse.data
        } finally {
            setIsLoading(false)
        }
    }

    const logoutUser = async (): Promise<void> => {
        try {
            const token = Cookies.get('at_parlour')
            if (!token) {
                throw ({ message: "You are not logged in. Login first to logout.", status: "UNAUTHORIZED_LOGOUT_ERR" })
            }
            await axiosInstance.post("/auth/logout", {}, {
                headers: {
                    Authorization: "Bearer " + token
                }
            })
            Cookies.remove('at_parlour')
            setLoggedInUser(null)
        } catch (exception) {
            throw (exception)
        }
    }


    useEffect(() => {
        getLoggedInUser()
    }, [])

    return (
        isLoading ? "Loading..." :
            <AuthContext.Provider value={{
                loggedInUser: loggedInUser,
                loginUser: loginUser,
                logoutUser: logoutUser,
                getLoggedInUser: getLoggedInUser,
                authToken: Cookies.get("at_parlour")
            }}>
                {children}
            </AuthContext.Provider>
    )
}