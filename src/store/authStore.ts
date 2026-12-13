import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { User } from '../types/auth';
import { login as loginRequest } from '../services/authService';

interface AuthState {
  token: string | null;
  user: User | null;
  expiresAt: number | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      expiresAt: null,

      login: async (username, password) => {
        const session = await loginRequest(username, password);
        set({ token: session.token, user: session.user, expiresAt: session.expiresAt });
      },

      logout: () => {
        set({ token: null, user: null, expiresAt: null });
      },
    }),
    {
      name: 'movie-watchlist-auth',
      // sessionStorage is cleared when the tab closes (safer than localStorage),
      // but it is still readable by JavaScript, so it is vulnerable to XSS.
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        expiresAt: state.expiresAt,
      }),
    },
  ),
);

/** True only if there is a token AND it has not expired */
export function selectIsAuthenticated(state: AuthState): boolean {
  return state.token !== null && state.expiresAt !== null && state.expiresAt > Date.now();
}