import api, { unwrapApiResponse } from "./axios";
import type { AuthResponse, User } from "@/types/auth";

export interface LoginPayload {
  email: string;
  password: string;
}

export const loginRequest = async (payload: LoginPayload) => {
  const response = await api.post("/auth/login", payload);
  return unwrapApiResponse<AuthResponse>(response);
};

export const logoutRequest = async (refreshToken: string) => {
  const response = await api.post("/auth/logout", { refreshToken });
  return unwrapApiResponse<{ message: string }>(response);
};

export const getMeRequest = async () => {
  const response = await api.get("/auth/me");
  return unwrapApiResponse<User>(response);
};

export const refreshTokenRequest = async (refreshToken: string) => {
  const response = await api.post("/auth/refresh", { refreshToken });
  return unwrapApiResponse<{ accessToken: string }>(response);
};

