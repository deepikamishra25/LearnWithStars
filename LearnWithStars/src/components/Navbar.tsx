import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Sparkles, BookOpen, User, Headphones, Menu } from 'lucide-react';

interface SidebarItem {
  name: string;
  path: string;
  icon: React.ComponentType<any>;
  activeBg: string;
  activeColor: string;
  label: string;
}

export const Navbar: React.FC = () => {
  const location = useLocation();

  const menuItems: SidebarItem[] = [
    {
      name: 'Dashboard',
      path: '/',
      icon: Home,
      activeBg: 'bg-[#4B8BF5]',
      activeColor: 'text-white',
      label: 'Home'
    },
    {
      name: 'Star Tutors',
      path: '/select-teacher',
      icon: Sparkles,
      activeBg: 'bg-[#FF7A00]',
      activeColor: 'text-white',
      label: 'Tutors'
    },
    {
      name: 'Courses',
      path: '/courses',
      icon: BookOpen,
      activeBg: 'bg-[#FF4B91]',
      activeColor: 'text-white',
      label: 'Courses'
    },
    {
      name: 'Profile',
      path: '/profile',
      icon: User,
      activeBg: 'bg-[#00E5A3]',
      activeColor: 'text-zinc-950',
      label: 'Profile'
    },
    {
      name: 'Support',
      path: '#support',
      icon: Headphones,
      activeBg: 'bg-[#FFD600]',
      activeColor: 'text-zinc-950',
      label: 'Support'
    }
  ];

  const handleSupportClick = (e: React.MouseEvent, path: string) => {
    if (path === '#support') {
      e.preventDefault();
      alert('Support hub: Contacting customer success at support@learnwithstars.com');
    }
  };

  return (
    <aside className="w-20 md:w-24 shrink-0 bg-[#12132A] border-r border-zinc-800/40 flex flex-col items-center py-4 select-none z-30 min-h-screen">
      {/* Top Burger Toggle placeholder */}
      <div className="p-3 mb-6 rounded-xl hover:bg-[#1E2040] text-[#A0A4C0] hover:text-white cursor-pointer transition-all duration-300">
        <Menu className="w-5 h-5" />
      </div>

      {/* Nav stack */}
      <nav className="flex-grow w-full flex flex-col items-center space-y-4 px-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.name}
              to={item.path === '#support' ? '/' : item.path}
              onClick={(e) => handleSupportClick(e, item.path)}
              className="group w-full flex flex-col items-center text-center space-y-1.5"
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 transform group-hover:scale-105 ${
                  isActive
                    ? `${item.activeBg} ${item.activeColor} shadow-lg shadow-black/30`
                    : 'bg-transparent text-[#A0A4C0] hover:bg-[#1E2040] hover:text-white'
                }`}
                title={item.name}
              >
                <item.icon className="w-5 h-5" />
              </div>
              <span
                className={`text-[9px] font-bold tracking-tight px-1 uppercase truncate max-w-full transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-[#A0A4C0] group-hover:text-white'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
