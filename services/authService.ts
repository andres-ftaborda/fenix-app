
import { User } from '../types';
import { mockApi } from './mockApi';

const AUTH_KEY = 'fenix_user';

export const authService = {
  async login(email: string): Promise<User> {
    const user = await mockApi.login(email);
    if (!user) throw new Error('Credenciales inválidas');
    
    this.saveSession(user);
    return user;
  },

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
  },

  saveSession(user: User): void {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  },

  getCurrentUser(): User | null {
    const saved = localStorage.getItem(AUTH_KEY);
    if (!saved) return null;
    try {
      return JSON.parse(saved);
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    return !!this.getCurrentUser();
  }
};
