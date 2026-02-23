import { useTokenStore } from '@/store/useTokenStore';
import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';
import type { TokenResponse } from './token';

// API 응답 타입
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

// API 에러 타입
export interface ApiError<T = unknown> {
  code: number;
  message: string;
  data: T;
}

// 기본 설정: MSW 활성화 시 상대 경로 사용
const baseURL = import.meta.env.VITE_APP_MSW === 'true' ? '' : import.meta.env.VITE_API_URL;
const shouldUseCredentials = import.meta.env.DEV && import.meta.env.MODE === 'localdev';

// Public 클라이언트 (토큰 필요 X)
export const publicClient: AxiosInstance = axios.create({
  baseURL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: shouldUseCredentials,
});

// Private 클라이언트 (토큰 필요 O)
const apiClient: AxiosInstance = axios.create({
  baseURL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: shouldUseCredentials,
});

// 요청 인터셉터
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const state = useTokenStore.getState();
    const token = state.token || undefined;
    if (token) config.headers.Authorization = `Bearer ${token}`;

    config.metadata = { startTime: new Date() };

    return config;
  },
  (error: AxiosError) => {
    console.error(`Request error: ${error}`);
    return Promise.reject(error);
  },
);

let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  if (isRefreshing && refreshPromise) return refreshPromise;

  isRefreshing = true;
  const token = useTokenStore.getState().token;
  if (!token) {
    isRefreshing = false;
    return null;
  }

  refreshPromise = publicClient
    .get<TokenResponse>('/api/token')
    .then((res) => {
      const body = res.data;
      const access = body.data.accessToken;
      if (access) {
        useTokenStore.getState().setToken(access);
        return access;
      }
      return null;
    })
    .catch(() => null)
    .finally(() => {
      isRefreshing = false;
      refreshPromise = null;
    });
  return refreshPromise;
}

// 응답 인터셉터
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (error.response.data.code === 4999) {
        originalRequest._retry = true;
        const newToken = await refreshAccessToken();
        if (newToken) {
          originalRequest.headers = {
            ...(originalRequest.headers ?? {}),
            Authorization: `Bearer ${newToken}`,
          } as InternalAxiosRequestConfig['headers'];
          return apiClient(originalRequest);
        }
      }
      console.error(`Response error: ${error}`);
      return Promise.reject(error);
    }

    // 네트워크 에러 처리
    if (!error.response) {
      const networkError: ApiError = {
        code: 0,
        message: 'Network error. Please check your connection.',
        data: null,
      };
      return Promise.reject(networkError);
    }

    // 기타 에러 처리
    const apiError: ApiError = {
      code: error.response.status,
      message: (error.response.data as { message?: string } | undefined)?.message || 'An unexpected error occurred',
      data: error.response.data ?? null,
    };

    return Promise.reject(apiError);
  },
);

// axios 설정에 메타데이터 타입 추가
export const api = {
  get: <T = unknown>(url: string, config?: AxiosRequestConfig) => apiClient.get<ApiResponse<T>>(url, config).then((res) => res.data),
  post: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    apiClient.post<ApiResponse<T>>(url, data, config).then((res) => res.data),
  put: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    apiClient.put<ApiResponse<T>>(url, data, config).then((res) => res.data),
  patch: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    apiClient.patch<ApiResponse<T>>(url, data, config).then((res) => res.data),
  delete: <T = unknown>(url: string, config?: AxiosRequestConfig) => apiClient.delete<ApiResponse<T>>(url, config).then((res) => res.data),
};

declare module 'axios' {
  export interface AxiosRequestConfig {
    metadata?: {
      startTime?: Date;
    };
  }

  export interface InternalAxiosRequestConfig {
    metadata?: {
      startTime?: Date;
    };
  }
}

export default apiClient;
