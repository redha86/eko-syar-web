import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { User } from "@/types/auth";

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  token: string | null;
  isHydrated: boolean;
  setAuth: (accessToken: string, refreshToken: string, user: User) => void;
  setTokens: (accessToken: string, refreshToken: string | null, user: User | null) => void;
  logout: () => void;
}

const normalizeUser = (user: User | null) => {
  if (!user) {
    return null;
  }

  return {
    ...user,
    fullname: user.fullname || user.name || user.email,
  } as User;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      token: null,
      isHydrated: false,
      setAuth: (accessToken, refreshToken, user) =>
        set({
          accessToken,
          refreshToken,
          user: normalizeUser(user),
          token: accessToken,
          isHydrated: true,
        }),
      setTokens: (accessToken, refreshToken = null, user = null) =>
        set((state) => ({
          accessToken,
          refreshToken: refreshToken ?? state.refreshToken,
          user: normalizeUser(user ?? state.user),
          token: accessToken,
          isHydrated: true,
        })),
      logout: () =>
        set({
          accessToken: null,
          refreshToken: null,
          user: null,
          token: null,
          isHydrated: true,
        }),
    }),
    {
      name: "token",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
        token: state.accessToken,
        isHydrated: true,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.isHydrated = true;
          state.token = state.accessToken;
        }
      },
    },
  ),
);