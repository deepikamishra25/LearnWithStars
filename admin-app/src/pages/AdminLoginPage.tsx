import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { useAdminStore } from '../store/adminStore';
import { ADMIN_EMAIL, ADMIN_PASSWORD } from '../auth/adminAuth';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useAdminStore((s) => s.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (result.ok) {
      navigate('/admin/dashboard');
    } else {
      setError(result.error ?? 'Sign in failed.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0E1A] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#181930] border border-zinc-800/60 rounded-2xl p-8 shadow-xl">
        <div className="flex items-center justify-center gap-2 text-[#FF7A00] mb-4">
          <Shield className="w-8 h-8" />
          <h1 className="text-2xl font-bold text-white">Admin Sign In</h1>
        </div>

        <div className="mb-6 p-4 rounded-xl bg-[#0D0E1A] border border-[#FF7A00]/25 space-y-2">
          <p className="text-[10px] text-[#FF7A00] font-bold uppercase tracking-wider text-center">
            Admin credentials
          </p>
          <div className="text-center text-sm space-y-1">
            <p className="text-[#A0A4C0]">
              Email:{' '}
              <span className="text-white font-semibold select-all">{ADMIN_EMAIL}</span>
            </p>
            <p className="text-[#A0A4C0]">
              Password:{' '}
              <span className="text-white font-semibold select-all">{ADMIN_PASSWORD}</span>
            </p>
          </div>
        </div>

        <p className="text-center text-sm text-[#A0A4C0] mb-2">
          Role: <span className="text-[#FF7A00] font-semibold">admin</span> — session stored in this app only (port 5174).
        </p>
        <p className="text-center text-xs text-zinc-500 mb-8">
          Not for students. Use the User App on localhost:5173.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-[#A0A4C0] mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#0D0E1A] border border-zinc-700 text-white outline-none focus:border-[#FF7A00]"
              placeholder={ADMIN_EMAIL}
              autoComplete="username"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-[#A0A4C0] mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#0D0E1A] border border-zinc-700 text-white outline-none focus:border-[#FF7A00]"
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </div>
          {error && (
            <p className="text-sm text-red-400 bg-red-500/10 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#FF7A00] to-[#FF4B91] hover:opacity-90 transition-opacity"
          >
            Sign In as Admin
          </button>
        </form>
      </div>
    </div>
  );
};
