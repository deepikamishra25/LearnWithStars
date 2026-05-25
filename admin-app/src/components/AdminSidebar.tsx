import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Sparkles,
  ListVideo,
  LogOut,
  Shield,
} from 'lucide-react';
import { useAdminStore } from '../store/adminStore';

const navItems = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard, color: '#4B8BF5' },
  { label: 'Courses', path: '/admin/courses', icon: BookOpen, color: '#FF4B91' },
  { label: 'Celebrities', path: '/admin/celebrities', icon: Sparkles, color: '#FF7A00' },
  { label: 'Lessons', path: '/admin/lessons', icon: ListVideo, color: '#00E5A3' },
];

export const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAdminStore((s) => s.logout);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <aside className="w-64 shrink-0 bg-[#12132A] border-r border-zinc-800/60 flex flex-col">
      <div className="p-6 border-b border-zinc-800/60">
        <div className="flex items-center gap-2 text-[#FF7A00]">
          <Shield className="w-6 h-6" />
          <span className="font-bold text-white">Admin Panel</span>
        </div>
        <p className="text-xs text-[#A0A4C0] mt-1">LearnWithStars Platform</p>
        <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider text-[#FF7A00] px-2 py-0.5 rounded bg-[#FF7A00]/10 border border-[#FF7A00]/20">
          admin
        </span>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'text-white'
                  : 'text-[#A0A4C0] hover:bg-[#1E2040] hover:text-white'
              }`}
              style={active ? { backgroundColor: item.color } : undefined}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800/60">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#A0A4C0] hover:bg-[#1E2040] hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
};
