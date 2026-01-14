import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:3232/api", // local backend
  withCredentials: true,
});

let accessToken = null;
let isLoggedOut = false;
let isRefreshing = false;
let refreshQueue  = [];

export const setAccessToken = (token) => {
    accessToken = token;
    isLoggedOut = false;
};

export const clearAccessToken = () => {
    accessToken = null;
};

export const markLoggedOut = () => {
    isLoggedOut = true;
    accessToken = null;
    isRefreshing = false;
    refreshQueue  = [];
}

api.interceptors.request.use((config) => {
    if (accessToken && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

api.interceptors.response.use(
    (res) => res,
    async (error) => {
        const original = error.config;
        if (!error.response) {
            return Promise.reject(error);
        }

        const skipEndpoints = [
            "/auth/login",
            "/auth/register",
            "/auth/verify-otp",
            "/auth/resend-otp",
            "/auth/refresh-token",
            "/auth/forgot-password",
            "/auth/reset-password",
            "/auth/logout",
        ];

        if (skipEndpoints.some((p) => original?.url?.includes(p))) {
            return Promise.reject(error);
        }

        if (error.response.status !== 401) {
            return Promise.reject(error);
        }

        if (original._retry || isLoggedOut) {
            return Promise.reject(error);
        }

        original._retry = true;

        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                refreshQueue .push({ resolve, reject });
            }).then((token) => {
                original.headers.Authorization = `Bearer ${token}`;
                return api(original);
            });
        }

        isRefreshing = true;

        try {
            const res = await api.post("/auth/refresh-token");
            const newToken = res.data.accessToken;
            
            setAccessToken(newToken);
            isRefreshing = false;

            refreshQueue .forEach((p) => p.resolve(newToken));
            refreshQueue  = [];

            original.headers.Authorization = `Bearer ${newToken}`;
            return api(original);
        } catch (error) {
            markLoggedOut();

            refreshQueue .forEach((p) => p.reject(error));
            refreshQueue  = [];

            return Promise.reject(error);
        }
    }
);

export default api;