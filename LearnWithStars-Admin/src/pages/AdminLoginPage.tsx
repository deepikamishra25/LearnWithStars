import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { useAdminStore } from '../store/adminStore';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useAdminStore((s) => s.login);
  const admin = useAdminStore((s) => s.admin);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (admin?.isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [admin, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (login(email, password)) {
      navigate('/admin/dashboard');
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0E1A] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#181930] border border-zinc-800/60 rounded-2xl p-8 shadow-xl">
        <div className="flex items-center justify-center gap-2 text-[#FF7A00] mb-6">
          <Shield className="w-8 h-8" />
          <h1 className="text-2xl font-bold text-white">Admin Login</h1>
        </div>
        <p className="text-center text-sm text-[#A0A4C0] mb-8">
          Platform management — port 5174
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-[#A0A4C0] mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#0D0E1A] border border-zinc-700 text-white outline-none focus:border-[#FF7A00]"
              placeholder="admin@learnwithstars.com"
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
              required
            />
          </div>
          {error && (
            <p className="text-sm text-red-400 bg-red-500/10 px-3 py-2 rounded-lg">{error}</p>
          )}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#FF7A00] to-[#FF4B91] hover:opacity-90 transition-opacity"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};
