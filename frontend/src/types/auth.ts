export interface User {
  id: string;
  name?: string;
  fullname?: string;
  email: string;
  role: "STUDENT" | "ADMIN";
  phone?: string | null;
  avatar?: string | null;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}