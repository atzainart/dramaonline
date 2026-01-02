import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, name: string) => void;
  register: (email: string, name: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email, name) => {
        // Mock login
        set({
          user: { id: '1', email, name, avatar: 'https://github.com/shadcn.png' },
          isAuthenticated: true,
        });
      },
      register: (email, name) => {
        // Mock register
        set({
          user: { id: '1', email, name, avatar: 'https://github.com/shadcn.png' },
          isAuthenticated: true,
        });
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
