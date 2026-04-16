import { createContext } from "react";
import type { ICredentials } from "../components/auth/LoginForm";
import type { IImage } from "../config/globalType.config";


export interface IUser {
    id: string;
    name: string;
    email: string;
    address: string;
    phone: string;
    image: IImage;
    role: string;
    status: string;
}

export interface IAuthContext {
    loggedInUser: IUser | null | undefined,
    loginUser: (data: ICredentials) => Promise<IUser | void | undefined>,
    getLoggedInUser: () => Promise<IUser | void | undefined>,
    logoutUser: () => void,
    authToken: string | undefined
}

export const AuthContext = createContext<IAuthContext>({
    loggedInUser: null,
    loginUser: async (): Promise<IUser | void | undefined> => { },
    getLoggedInUser: async (): Promise<IUser | void | undefined> => { },
    logoutUser: () => { },
    authToken: undefined,
})