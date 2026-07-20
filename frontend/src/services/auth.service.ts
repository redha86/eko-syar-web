import {
  getMeRequest,
  loginRequest,
  logoutRequest,
  refreshTokenRequest,
} from "@/api/auth.api";

export async function login(payload: { email: string; password: string }) {
  return loginRequest(payload);
}

export async function logout(refreshToken: string) {
  return logoutRequest(refreshToken);
}

export async function getMe() {
  return getMeRequest();
}

export async function refreshToken(refreshToken: string) {
  return refreshTokenRequest(refreshToken);
}

