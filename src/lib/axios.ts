import axios from "axios";

import { env } from "../config/env";
import { getApiError } from "../utils/get-api-error";
import { getAccessToken } from "../features/auth/auth.store";

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 10000,
  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    console.log("API Request:", config.method?.toUpperCase(), config.url);

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add this after the request interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },

  (error: unknown) => {
    return Promise.reject(getApiError(error));
  },
);

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
