import Axios, { InternalAxiosRequestConfig } from "axios";
import { isBrowser } from "./ssr";
import { AUTH_TOKEN_KEY } from "../contexts/auth.contexts";

const api = Axios.create();
type PaginatedResponse<T> = {
  content: T;
  totalItems: number;
};
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const isExternal = !!config?.url?.startsWith("http");
  const token = isBrowser ? localStorage.getItem(AUTH_TOKEN_KEY) : null;

  if (token && !isExternal) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  config.baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
  config.headers["Content-Type"] = "application/json";

  return config;
});

api.interceptors.response.use(
  (response) => {
    if (response.headers["x-total-count"]) {
      return {
        content: response.data,
        totalItems: Number(response.headers["x-total-count"]),
      } as PaginatedResponse<unknown>;
    }
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      if (isBrowser) {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);
api.interceptors.request.use(
  (config) => {
    console.log("🔍 Full URL:", config.baseURL! + config.url);
    console.log("📍 Base URL:", config.baseURL);
    console.log("🛣️ Path:", config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);
export default api;
