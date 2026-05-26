import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@nestfinder/shared';
import { api } from '@/lib/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    name: string;
    role: string;
    phone?: string;
  }) => Promise<void>;
  logout: () => void;
  fetchMe: () => Promise<void>;
  setToken: (token: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,

      setToken: (token) => {
        localStorage.setItem('nestfinder_token', token);
        set({ token });
      },

      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const data = await api<{ user: User; tokens: { accessToken: string } }>(
            '/auth/login',
            { method: 'POST', body: JSON.stringify({ email, password }) }
          );
          localStorage.setItem('nestfinder_token', data.tokens.accessToken);
          set({ user: data.user, token: data.tokens.accessToken, isLoading: false });
        } catch (e) {
          set({ isLoading: false });
          throw e;
        }
      },

      register: async (body) => {
        set({ isLoading: true });
        try {
          const data = await api<{ user: User; tokens: { accessToken: string } }>(
            '/auth/register',
            { method: 'POST', body: JSON.stringify(body) }
          );
          localStorage.setItem('nestfinder_token', data.tokens.accessToken);
          set({ user: data.user, token: data.tokens.accessToken, isLoading: false });
        } catch (e) {
          set({ isLoading: false });
          throw e;
        }
      },

      logout: () => {
        localStorage.removeItem('nestfinder_token');
        set({ user: null, token: null });
      },

      fetchMe: async () => {
        const token = get().token ?? localStorage.getItem('nestfinder_token');
        if (!token) return;
        try {
          const user = await api<User>('/auth/me');
          set({ user, token });
        } catch {
          get().logout();
        }
      },
    }),
    { name: 'nestfinder-auth', partialize: (s) => ({ token: s.token, user: s.user }) }
  )
);
