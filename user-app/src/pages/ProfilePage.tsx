import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Sparkles, Flame, Clock, Trophy, CheckCircle2, Users, GraduationCap, RefreshCw, Edit2, Check } from 'lucide-react';
import { InstructorAvatar } from '../components/InstructorAvatar';

export const ProfilePage: React.FC = () => {
  const { user, badges, resetProgress, teachers, activeCelebrityId } = useStore();
  const activeInstructor = teachers.find((t) => t.id === activeCelebrityId);
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(user?.name || '');

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-6">
        <Trophy className="w-16 h-16 text-zinc-650 mx-auto" />
        <h2 className="text-2xl font-bold text-white">No Student Profile Loaded</h2>
        <p className="text-zinc-400 text-sm">Please sign in or create an account to view your gamified profile page.</p>
        <a href="/login" className="inline-block px-6 py-3 bg-amber-500 text-zinc-950 font-bold rounded-xl shadow-gold-glow">Sign In</a>
      </div>
    );
  }

  const handleSaveName = () => {
    if (newName.trim()) {
      useStore.setState((state) => {
        if (!state.user) return {};
        return {
          user: {
            ...state.user,
            name: newName,
          },
        };
      });
      setIsEditing(false);
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all your learning progress, completed lessons, streaks, and badges?')) {
      resetProgress();
      setNewName('Alex Star');
    }
  };

  // Map icon name to Lucide components
  const getBadgeIcon = (iconName: string, isUnlocked: boolean) => {
    const props = {
      className: `w-7 h-7 ${isUnlocked ? 'text-amber-400' : 'text-zinc-600'}`
    };
    
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles {...props} />;
      case 'CheckCircle2':
        return <CheckCircle2 {...props} />;
      case 'GraduationCap':
        return <GraduationCap {...props} />;
      case 'Users':
        return <Users {...props} />;
      case 'Trophy':
        return <Trophy {...props} />;
      default:
        return <Trophy {...props} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">Student Profile</h1>
        <p className="text-zinc-400 text-sm mt-1">Track your academy accomplishments, learning streaks, and certificates.</p>
      </div>

      {activeInstructor && (
        <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-[#181930] border border-zinc-800/60">
          <InstructorAvatar
            icon={activeInstructor.professionIcon}
            accentColor={activeInstructor.accentColor}
            size="md"
          />
          <div className="flex-grow">
            <p className="text-[10px] text-[#A0A4C0] uppercase font-bold tracking-wider">
              Active AI instructor
            </p>
            <p className="font-bold text-white">{activeInstructor.name}</p>
            <p className="text-xs text-[#A0A4C0]">{activeInstructor.role}</p>
          </div>
          <Link
            to="/select-teacher"
            className="text-xs font-bold text-[#FF7A00] hover:text-[#FF4B91] shrink-0"
          >
            Change instructor →
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Column: Student Card */}
        <div className="md:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-3xl text-center relative overflow-hidden border border-zinc-800">
            {/* Background Accent */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 to-purple-600" />
            
            {/* Profile Avatar */}
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-purple-500 to-amber-400 flex items-center justify-center font-bold text-white text-3xl shadow-glass-glow my-4">
              {user.name.charAt(0)}
            </div>

            {/* Name Input/Text */}
            <div className="space-y-1">
              {isEditing ? (
                <div className="flex items-center justify-center space-x-1.5 pt-1">
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-32 px-2 py-1 rounded bg-zinc-800 border border-zinc-750 text-white text-sm text-center focus:outline-none focus:border-amber-500"
                    maxLength={15}
                  />
                  <button onClick={handleSaveName} className="p-1 rounded bg-amber-500 hover:bg-amber-600 text-zinc-950">
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-1.5">
                  <h3 className="font-extrabold text-white text-lg">{user.name}</h3>
                  <button onClick={() => setIsEditing(true)} className="text-zinc-500 hover:text-zinc-300">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              <p className="text-zinc-500 text-xs truncate">{user.email}</p>
            </div>

            {/* General Stats summary */}
            <div className="border-t border-zinc-850 mt-6 pt-6 grid grid-cols-2 gap-4 text-left">
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase font-semibold">Enrolled In</span>
                <span className="text-sm font-bold text-white mt-1 block">
                  {user.enrolledCourses.length} {user.enrolledCourses.length === 1 ? 'Class' : 'Classes'}
                </span>
              </div>
              
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase font-semibold">Lessons Done</span>
                <span className="text-sm font-bold text-white mt-1 block">
                  {user.completedLessons.length} Completed
                </span>
              </div>
            </div>
          </div>

          {/* Reset Progress Action */}
          <button
            onClick={handleReset}
            className="w-full py-3 bg-zinc-900/50 hover:bg-red-500/10 hover:text-red-400 text-zinc-500 border border-zinc-850 hover:border-red-500/25 rounded-2xl flex items-center justify-center space-x-2 text-xs font-bold transition-all duration-300"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset All Progress</span>
          </button>
        </div>

        {/* Right Column: Statistics Grid & Badges */}
        <div className="md:col-span-8 space-y-6">
          {/* Progress Analytics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="glass-panel p-5 rounded-2xl border border-zinc-850 flex items-center space-x-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 shadow-gold-glow animate-pulse-slow">
                <Flame className="w-6 h-6 fill-amber-500" />
              </div>
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Learning Streak</span>
                <span className="block text-xl font-black text-white mt-0.5">{user.learningStreak} Days</span>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-zinc-850 flex items-center space-x-4">
              <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 shadow-glass-glow">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Study Duration</span>
                <span className="block text-xl font-black text-white mt-0.5">{user.learningTime} Mins</span>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-zinc-850 flex items-center space-x-4">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Achievements</span>
                <span className="block text-xl font-black text-white mt-0.5">
                  {badges.filter(b => b.unlocked).length} / {badges.length}
                </span>
              </div>
            </div>
          </div>

          {/* Badges Box */}
          <div className="glass-panel-glow p-6 sm:p-8 rounded-3xl border border-purple-500/10 space-y-6">
            <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>Academy Badges</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {badges.map((badge) => {
                const isUnlocked = badge.unlocked;

                return (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-2xl border flex items-center gap-4 transition-all duration-500 ${
                      isUnlocked
                        ? 'bg-zinc-900/60 border-amber-500/25 shadow-gold-glow'
                        : 'bg-zinc-950/40 border-zinc-850/60 opacity-60'
                    }`}
                  >
                    {/* Badge Icon circle */}
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${
                      isUnlocked
                        ? 'bg-gradient-to-tr from-amber-500/20 to-amber-600/10 border border-amber-500/30'
                        : 'bg-zinc-850 border border-zinc-800'
                    }`}>
                      {getBadgeIcon(badge.iconName, isUnlocked)}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center space-x-1.5">
                        <h4 className={`font-bold text-sm ${isUnlocked ? 'text-white' : 'text-zinc-500'}`}>
                          {badge.title}
                        </h4>
                        {isUnlocked && <span className="text-[9px] bg-green-500/20 text-green-400 font-bold px-1.5 py-0.5 rounded">UNLOCKED</span>}
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
