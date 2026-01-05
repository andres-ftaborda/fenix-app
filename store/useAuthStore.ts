
import { create } from 'zustand';
import { User } from '../types';
import { authService } from '../services/authService';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string) => Promise<void>;
  logout: () => void;
  init: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,
  login: async (email: string) => {
    set({ loading: true, error: null });
    try {
      const user = await authService.login(email);
      set({ user, loading: false });
    } catch (err: any) {
      set({ error: err.message || 'Error al iniciar sesión', loading: false });
      throw err;
    }
  },
  logout: () => {
    authService.logout();
    set({ user: null });
  },
  init: () => {
    const user = authService.getCurrentUser();
    set({ user });
  }
}));
