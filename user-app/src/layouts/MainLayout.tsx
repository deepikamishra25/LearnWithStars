import React, { useRef, useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Search, Bell, MessageSquare, Heart, Sparkles, LogOut } from 'lucide-react';
import { useStore, selectIsStudent } from '../store/useStore';
import { AiDisclaimer } from '../components/AiDisclaimer';
import { HeaderDropdown } from '../components/HeaderDropdown';
import { MOCK_MESSAGES, MOCK_NOTIFICATIONS } from '../data/headerInbox';

type HeaderPanel = 'messages' | 'notifications' | null;

export const MainLayout: React.FC = () => {
  const user = useStore((s) => s.user);
  const isStudent = useStore(selectIsStudent);
  const logout = useStore((s) => s.logout);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [openPanel, setOpenPanel] = useState<HeaderPanel>(null);
  const messagesBtnRef = useRef<HTMLButtonElement>(null);
  const notificationsBtnRef = useRef<HTMLButtonElement>(null);

  const unreadMessages = MOCK_MESSAGES.filter((m) => m.unread).length;
  const unreadNotifications = MOCK_NOTIFICATIONS.filter((n) => n.unread).length;

  const togglePanel = (panel: Exclude<HeaderPanel, null>) => {
    setOpenPanel((current) => (current === panel ? null : panel));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0D0E1A] text-[#e2e8f0] overflow-x-hidden font-sans">
      {/* Sidebar (Left Dock) */}
      <Navbar />

      {/* Main Content Pane (Right Area) */}
      <div className="flex-grow flex flex-col min-w-0 bg-[#0D0E1A]">
        
        {/* Sticky Top Header Bar */}
        <header className="h-20 border-b border-zinc-800/40 bg-[#0D0E1A]/95 backdrop-blur-md sticky top-0 z-40 px-6 sm:px-8 flex items-center justify-between gap-4 select-none">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2.5 shrink-0 group">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-[#FF7A00] to-[#FF4B91] shadow-lg shadow-black/30 group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-black text-xl tracking-tight text-white">
              LearnWith<span className="text-[#FF7A00]">Stars</span>
            </span>
          </Link>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative max-w-lg w-full flex-grow mx-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A4C0]" />
            <input
              type="text"
              placeholder="Search for opportunities, masterclasses, tutors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#12132A] border border-zinc-800/60 text-sm text-white placeholder-[#A0A4C0] focus:outline-none focus:border-[#4B8BF5]/60 focus:ring-1 focus:ring-[#4B8BF5]/30 transition-all duration-300"
            />
          </form>

          {/* Header Action Menu */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button
                ref={messagesBtnRef}
                type="button"
                onClick={() => togglePanel('messages')}
                className={`p-2.5 rounded-full transition-colors duration-300 ${
                  openPanel === 'messages'
                    ? 'bg-[#1E2040] text-white'
                    : 'hover:bg-[#1E2040] text-[#A0A4C0] hover:text-white'
                }`}
                title="Messages"
                aria-expanded={openPanel === 'messages'}
                aria-haspopup="dialog"
              >
                <MessageSquare className="w-5 h-5" />
              </button>
              {unreadMessages > 0 && openPanel !== 'messages' && (
                <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#4B8BF5] ring-2 ring-[#0D0E1A]" />
              )}
              {openPanel === 'messages' && (
                <HeaderDropdown
                  title="Messages"
                  items={MOCK_MESSAGES}
                  emptyLabel="No messages yet."
                  onClose={() => setOpenPanel(null)}
                  anchorRef={messagesBtnRef}
                />
              )}
            </div>

            <div className="relative">
              <button
                ref={notificationsBtnRef}
                type="button"
                onClick={() => togglePanel('notifications')}
                className={`p-2.5 rounded-full transition-colors duration-300 relative ${
                  openPanel === 'notifications'
                    ? 'bg-[#1E2040] text-white'
                    : 'hover:bg-[#1E2040] text-[#A0A4C0] hover:text-white'
                }`}
                title="Notifications"
                aria-expanded={openPanel === 'notifications'}
                aria-haspopup="dialog"
              >
                <Bell className="w-5 h-5" />
              </button>
              {unreadNotifications > 0 && openPanel !== 'notifications' && (
                <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#FF4B91] ring-2 ring-[#0D0E1A] pointer-events-none" />
              )}
              {openPanel === 'notifications' && (
                <HeaderDropdown
                  title="Notifications"
                  items={MOCK_NOTIFICATIONS}
                  emptyLabel="No notifications yet."
                  onClose={() => setOpenPanel(null)}
                  anchorRef={notificationsBtnRef}
                />
              )}
            </div>

            {/* Profile Avatar / Auth */}
            {isStudent && user ? (
              <div className="flex items-center space-x-2">
                <span className="hidden lg:inline text-[10px] font-bold uppercase tracking-wider text-[#00E5A3] px-2 py-1 rounded-md bg-[#00E5A3]/10 border border-[#00E5A3]/20">
                  student
                </span>
                <Link to="/profile" className="flex items-center space-x-2.5 p-1 pr-3.5 rounded-full bg-[#12132A] border border-zinc-800/40 hover:border-[#4B8BF5]/35 hover:bg-[#1E2040] transition-all duration-300">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#FF7A00] to-[#FF4B91] flex items-center justify-center font-bold text-white text-sm">
                    {user.name.charAt(0)}
                  </div>
                  <span className="hidden sm:inline text-xs font-semibold text-[#e2e8f0]">{user.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="p-2.5 rounded-full hover:bg-[#1E2040] text-[#A0A4C0] hover:text-white transition-colors"
                  title="Sign out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 text-xs font-bold text-white bg-[#12132A] hover:bg-[#1E2040] border border-zinc-800/50 rounded-xl transition-all duration-300"
              >
                Sign In
              </Link>
            )}

            {/* Enterprise CTA Button */}
            <button
              onClick={() => alert('Welcome to LearnWithStars for Enterprise!')}
              className="hidden sm:block px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-[#FF7A00] to-[#FF4B91] hover:from-[#e06b00] hover:to-[#e6357e] rounded-full shadow-lg shadow-[#FF7A00]/15 hover:shadow-pink-500/10 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              For Enterprise
            </button>
          </div>
        </header>

        {/* Search Bar for Mobile only */}
        <div className="md:hidden px-6 pt-4">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A4C0]" />
            <input
              type="text"
              placeholder="Search for opportunities, tutors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#12132A] border border-zinc-800/60 text-xs text-white placeholder-[#A0A4C0] focus:outline-none"
            />
          </form>
        </div>

        {/* Outlet Main Page Container */}
        <main className="flex-grow p-6 sm:p-8 md:p-10 z-10">
          <Outlet />
        </main>

        {/* Global Footer */}
        <footer className="border-t border-zinc-800/40 bg-[#12132A]/30 py-8 px-6 sm:px-8 mt-12 z-10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-tr from-[#FF7A00] to-[#FF4B91]">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-sm tracking-tight text-white">
                LearnWith<span className="text-[#FF7A00]">Stars</span>
              </span>
            </div>
            
            <div className="max-w-md text-center md:text-left space-y-2">
              <p className="text-[#A0A4C0] text-xs">
                &copy; {new Date().getFullYear()} LearnWithStars — AI celebrity coding education (demo).
              </p>
              <AiDisclaimer compact />
            </div>
            
            <div className="flex items-center space-x-1 text-[#A0A4C0] text-xs">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-[#FF4B91] fill-[#FF4B91]" />
              <span>for learners worldwide.</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
