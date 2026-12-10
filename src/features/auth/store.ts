import { z } from "zod";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UserSchema, type User } from "./api";

const PersistedAuthSchema = z.object({
  user: UserSchema.nullable(),
});

interface AuthState {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: "mediatheque-auth",
      partialize: (state) => ({ user: state.user }),
      merge: (persistedState, currentState) => {
        const parsed = PersistedAuthSchema.safeParse(persistedState);
        if (!parsed.success) {
          return currentState;
        }
        return { ...currentState, user: parsed.data.user };
      },
    },
  ),
);

export function useCurrentUser(): User {
  const user = useAuthStore((s) => s.user);
  if (!user) {
    throw new Error("useCurrentUser doit être utilisé dans une route protégée");
  }
  return user;
}