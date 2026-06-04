// src/Apis/config/axiosConfig.ts
import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from "axios";
import { BASE_URL } from "../endpoints/URLs";
import { toggleAuthModal } from "@/redux/features/components/AuthModalSlice";
import { store, useAppDispatch } from "@/app/store";

/* =====================
   Axios Instance
===================== */
export const userApiService: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

/* =====================
   Refresh Token
===================== */
export const refreshAccessToken = async (
  refreshToken?: string | null
): Promise<string | null> => {
  const token = refreshToken ?? localStorage.getItem("_refresh");

  if (!token) return null;

  try {
    const response = await axios.post<{ access: string }>(
      `${BASE_URL}/api/token/refresh`,
      { refresh: token }
    );

    return response.data.access;
  } catch {
    return null;
  }
};

/* =====================
   Request Interceptor
===================== */
userApiService.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const accessToken = localStorage.getItem("_auth");

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

/* =====================
   Response Interceptor
===================== */
let isRefreshing = false;
let refreshSubscribers: Array<(token: string | null) => void> = [];

function subscribeTokenRefresh(cb: (token: string | null) => void) {
  refreshSubscribers.push(cb);
}

function onRefreshed(token: string | null) {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
}

userApiService.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const dispatch = store.dispatch;

    const originalRequest = error.config as (AxiosRequestConfig & { _retry?: boolean });

    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }

    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        subscribeTokenRefresh((token) => {
          if (!token) return reject(error);

          originalRequest.headers = {
            ...(originalRequest.headers || {}),
            Authorization: `Bearer ${token}`,
          };

          resolve(userApiService(originalRequest));
        });
      });
    }

    isRefreshing = true;

    try {
      const newAccessToken = await refreshAccessToken();

      if (!newAccessToken) {
        localStorage.removeItem("_auth");
        localStorage.removeItem("_refresh");
        dispatch(toggleAuthModal(true));
        onRefreshed(null);
        return Promise.reject(error);
      }

      localStorage.setItem("_auth", newAccessToken);

      userApiService.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;

      onRefreshed(newAccessToken);

      originalRequest.headers = {
        ...(originalRequest.headers || {}),
        Authorization: `Bearer ${newAccessToken}`,
      };

      return userApiService(originalRequest);
    } finally {
      isRefreshing = false;
    }
  }
);

export default userApiService;
