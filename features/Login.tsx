
import React, { useState } from 'react';
import { User } from '../types';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useAuthStore } from '../store/useAuthStore';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const { login, loading, error } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email);
    } catch (err) {
      // Error manejado en el store
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <Card className="max-w-md w-full p-10 space-y-8 rounded-3xl shadow-xl border-slate-100">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-indigo-600 flex items-center justify-center gap-2">
            <span>🔥</span> FÉNIX
          </h1>
          <h2 className="mt-6 text-2xl font-bold text-slate-900">Bienvenido de nuevo</h2>
          <p className="mt-2 text-sm text-slate-500">Accede a tu panel de gestión comercial</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <Input
              label="Correo Electrónico"
              type="email"
              required
              placeholder="comercial@fenix.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error || ''}
            />
            <Input
              label="Contraseña"
              type="password"
              required
              placeholder="••••••••"
            />
          </div>

          <Button type="submit" className="w-full" isLoading={loading}>
            Entrar al sistema
          </Button>
        </form>

        <div className="text-center space-y-4">
          <p className="text-xs text-slate-400">Fénix CRM v2.0 - Powered by Zustand</p>
          <div className="text-[10px] text-slate-400 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <p>Admin: admin@fenix.com</p>
            <p>Comercial: carlos@fenix.com</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
