import api from "@/api/axios";

export const userService = {
  getMe: () => api.get("/auth/me"),
};
