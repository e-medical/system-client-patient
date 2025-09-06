import axios, {type InternalAxiosRequestConfig, AxiosError, type AxiosResponse } from "axios";
import Cookies from "js-cookie";
import { AuthService } from "../Services/authService.ts";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// ✅ Request Interceptor (Fixed)
axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = Cookies.get("authToken");
        if (token) {
            config.headers = config.headers || {};  // Ensure headers exist
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error: AxiosError) => Promise.reject(error)
);

// ✅ Response Interceptor (No major issue here, just typed)
axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
        const status = error?.response?.status;

        if ([401, 403].includes(status ?? 0)) {
            AuthService.logout();
        }

        return Promise.reject(error?.response?.data || error.message);
    }
);

export default axiosInstance;
