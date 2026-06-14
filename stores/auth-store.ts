"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthMode } from "@/types/auth";

type Session = {
  email: string;
  mode: AuthMode;
  name?: string;
  city?: string;
  isAuthenticated: boolean;
};

type AuthStore = {
  session: Session | null;
  setSession: (session: Session) => void;
  clearSession: () => void;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      session: null,
      setSession: (session) => set({ session }),
      clearSession: () => set({ session: null }),
    }),
    {
      name: "stayerra-auth",
    },
  ),
);
