import axios, { AxiosError } from "axios";
import { AppConfig } from "./app.config";

const axiosInstance = axios.create({
    baseURL: AppConfig.baseUrl,
    timeout: 20000,
    timeoutErrorMessage: "Server timed out...",
    responseType: "json",
    headers: {
        "Content-Type": "application/json"
    }
})

// TODO: Setup Interceptors in Request as well as response
axiosInstance.interceptors.response.use((response) => {
    return response.data
}, (error: AxiosError<any>) => {
    throw ({
        code: error?.status,
        ...error?.response?.data
    })
})

export default axiosInstance