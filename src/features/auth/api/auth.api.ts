import { apiClient } from "../../../lib/axios";

import type {
  LoginInput,
  LoginResponse,
  RegisterInput,
  AuthUser,
} from "../types/auth.types";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function loginUser(input: LoginInput): Promise<LoginResponse> {
  const response = await apiClient.post<ApiResponse<LoginResponse>>(
    "/auth/login",
    input,
  );

  return response.data.data;
}

export async function registerUser(input: RegisterInput): Promise<AuthUser> {
  const response = await apiClient.post<ApiResponse<AuthUser>>(
    "/auth/register",
    input,
  );

  return response.data.data;
}

export async function refreshAccessToken(): Promise<string> {
  const response =
    await apiClient.post<ApiResponse<{ accessToken: string }>>("/auth/refresh");

  return response.data.data.accessToken;
}
