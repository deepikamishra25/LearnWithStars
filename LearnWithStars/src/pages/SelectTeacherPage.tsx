import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Star, Award, Quote, ChevronRight, BookOpen, ArrowRight } from 'lucide-react';

export const SelectTeacherPage: React.FC = () => {
  const { teachers, courses, selectedTeacherId, selectTeacher } = useStore();
  const navigate = useNavigate();

  const activeTeacher = teachers.find(t => t.id === selectedTeacherId) || teachers[0];

  const handleTeacherClick = (id: string) => {
    selectTeacher(id);
  };

  const handleViewCourses = (teacherId: string) => {
    navigate('/courses', { state: { filterTeacherId: teacherId } });
  };

  return (
    <div className="max-w-7xl mx-auto py-6 space-y-12 animate-fade-in">
      {/* Page header */}
      <div className="space-y-3 text-center max-w-xl mx-auto">
        <span className="text-[#FF7A00] text-xs font-bold tracking-widest uppercase">Elite Instructors</span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white">Learn from the World's Masters</h1>
        <p className="text-[#A0A4C0] text-xs sm:text-sm">
          Click on any star teacher below to view their profile, philosophy, and masterclasses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Teacher Cards Grid */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="section-header-custom select-none mb-2">
            <span className="orange-sparkle-icon">✦</span> Instructor Roster
          </h2>
          
          <div className="grid grid-cols-1 gap-4">
            {teachers.map((teacher) => {
              const isSelected = selectedTeacherId === teacher.id || (!selectedTeacherId && teacher.id === activeTeacher.id);
              const teacherCourses = courses.filter(c => c.teacherId === teacher.id);

              return (
                <button
                  key={teacher.id}
                  onClick={() => handleTeacherClick(teacher.id)}
                  className={`w-full text-left p-4 rounded-2xl border flex items-center gap-4 transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#1E2040] border-[#FF7A00]/50 shadow-lg shadow-black/25 scale-[1.01]'
                      : 'bg-[#181930] border-zinc-800/40 hover:border-zinc-700 hover:bg-[#1E2040]'
                  }`}
                >
                  <img
                    src={teacher.avatar}
                    alt={teacher.name}
                    className="w-14 h-14 rounded-full object-cover border border-zinc-800 shrink-0"
                  />
                  
                  <div className="flex-grow min-w-0">
                    <h3 className="font-bold text-white text-sm sm:text-base truncate">{teacher.name}</h3>
                    <p className="text-[#A0A4C0] text-xs truncate mt-0.5">{teacher.role}</p>
                    
                    <div className="flex items-center space-x-3 mt-2 text-[10px] text-[#A0A4C0] font-semibold">
                      <span className="flex items-center text-[#FFD600]">
                        <Star className="w-3.5 h-3.5 fill-[#FFD600] mr-0.5" />
                        {teacher.rating.toFixed(2)}
                      </span>
                      <span>•</span>
                      <span>{teacherCourses.length} {teacherCourses.length === 1 ? 'Class' : 'Classes'}</span>
                    </div>
                  </div>

                  <ChevronRight className={`w-5 h-5 text-zinc-650 transition-transform ${isSelected ? 'translate-x-1 text-[#FF7A00]' : ''}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Detailed Teacher Profile */}
        <div className="lg:col-span-7">
          {activeTeacher && (
            <div className="bg-[#181930] border border-zinc-800/40 hover:border-[#FF7A00]/25 rounded-3xl overflow-hidden shadow-xl flex flex-col h-full hover:shadow-orange-glow transition-all duration-300">
              {/* Cover Banner */}
              <div className="relative h-44 sm:h-56">
                <img
                  src={activeTeacher.backgroundImage}
                  alt={activeTeacher.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181930] via-[#181930]/40 to-transparent" />
                
                {/* Avatar Overlay */}
                <div className="absolute -bottom-8 left-6 sm:left-8 flex items-end space-x-4">
                  <img
                    src={activeTeacher.avatar}
                    alt={activeTeacher.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-[#181930] shadow-lg"
                  />
                  <div className="mb-2">
                    <h2 className="text-lg sm:text-xl font-black text-white">{activeTeacher.name}</h2>
                    <p className="text-xs text-[#FF7A00] font-bold flex items-center">
                      <Award className="w-3.5 h-3.5 mr-1" />
                      {activeTeacher.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bio & Details */}
              <div className="p-6 sm:p-8 pt-12 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-6">
                  {/* Quote Block */}
                  <div className="relative p-5 rounded-2xl bg-[#12132A] border border-zinc-800/40 flex items-start gap-4">
                    <Quote className="w-6 h-6 text-[#FF4B91] shrink-0 mt-1 fill-[#FF4B91]/5" />
                    <p className="text-[#A0A4C0] italic text-xs sm:text-sm leading-relaxed">
                      "{activeTeacher.quote}"
                    </p>
                  </div>

                  {/* Bio */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold uppercase text-zinc-500 tracking-wider">Biography</h4>
                    <p className="text-[#A0A4C0] text-xs sm:text-sm leading-relaxed">
                      {activeTeacher.bio}
                    </p>
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#12132A] border border-zinc-800/40 p-4 rounded-xl">
                      <span className="block text-[9px] text-[#A0A4C0] uppercase font-bold tracking-wider">Reviews</span>
                      <span className="text-sm sm:text-base font-bold text-white mt-1 block">
                        {activeTeacher.reviewCount.toLocaleString()} Verified
                      </span>
                    </div>

                    <div className="bg-[#12132A] border border-zinc-800/40 p-4 rounded-xl">
                      <span className="block text-[9px] text-[#A0A4C0] uppercase font-bold tracking-wider">Rating</span>
                      <span className="text-sm sm:text-base font-bold text-[#FFD600] mt-1 flex items-center">
                        <Star className="w-4 h-4 fill-current mr-1.5" />
                        {activeTeacher.rating.toFixed(2)} / 5.0
                      </span>
                    </div>
                  </div>
                </div>

                {/* Available Courses Button */}
                <div className="border-t border-zinc-800/40 pt-6">
                  <button
                    onClick={() => handleViewCourses(activeTeacher.id)}
                    className="w-full py-3.5 bg-[#4B8BF5] hover:bg-[#4B8BF5]/90 text-white font-bold rounded-xl flex items-center justify-center space-x-2 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-blue-500/10"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>View {activeTeacher.name}'s Courses</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
