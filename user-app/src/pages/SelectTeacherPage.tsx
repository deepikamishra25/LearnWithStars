import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Star, Award, Quote, ChevronRight, BookOpen, ArrowRight } from 'lucide-react';
import { InstructorAvatar } from '../components/InstructorAvatar';

export const SelectTeacherPage: React.FC = () => {
  const { teachers, courses, activeCelebrityId, setActiveCelebrity } = useStore();
  const navigate = useNavigate();

  const activeTeacher =
    teachers.find((t) => t.id === activeCelebrityId) || teachers[0];

  const handleTeacherClick = (id: string) => {
    setActiveCelebrity(id);
  };

  const handleViewCourses = (teacherId: string) => {
    navigate('/courses', { state: { filterTeacherId: teacherId } });
  };

  return (
    <div className="max-w-7xl mx-auto py-6 space-y-12 animate-fade-in">
      <div className="space-y-3 text-center max-w-xl mx-auto">
        <span className="text-[#FF7A00] text-xs font-bold tracking-widest uppercase">
          AI Celebrity Instructors
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white">
          Choose Your Instructor
        </h1>
        <p className="text-[#A0A4C0] text-xs sm:text-sm">
          Pick who teaches you — switch anytime while learning. Simulated AI voice & video for demo.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="section-header-custom select-none mb-2">
            <span className="orange-sparkle-icon">✦</span> Instructor Roster
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {teachers.map((teacher) => {
              const isSelected =
                activeCelebrityId === teacher.id ||
                (!activeCelebrityId && teacher.id === activeTeacher.id);
              const teacherCourses = courses.filter(
                (c) => c.teacherId === teacher.id
              );

              return (
                <button
                  key={teacher.id}
                  type="button"
                  onClick={() => handleTeacherClick(teacher.id)}
                  className={`w-full text-left p-4 rounded-2xl border flex items-center gap-4 transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#1E2040] shadow-lg shadow-black/25 scale-[1.01]'
                      : 'bg-[#181930] border-zinc-800/40 hover:border-zinc-700 hover:bg-[#1E2040]'
                  }`}
                  style={
                    isSelected
                      ? {
                          borderColor: `${teacher.accentColor}80`,
                          boxShadow: `0 0 20px ${teacher.accentColor}25`,
                        }
                      : undefined
                  }
                >
                  <InstructorAvatar
                    icon={teacher.professionIcon}
                    accentColor={teacher.accentColor}
                    size="md"
                  />

                  <div className="flex-grow min-w-0">
                    <h3 className="font-bold text-white text-sm sm:text-base truncate">
                      {teacher.name}
                    </h3>
                    <p className="text-[#A0A4C0] text-xs truncate">{teacher.role}</p>
                    <div className="flex items-center mt-1 text-[#FFD600] text-xs font-bold">
                      <Star className="w-3 h-3 fill-[#FFD600] mr-1" />
                      {teacher.rating.toFixed(2)}
                      <span className="text-[#A0A4C0] font-normal ml-2">
                        {teacherCourses.length} suggested courses
                      </span>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-5 h-5 shrink-0 ${isSelected ? 'text-[#FF7A00]' : 'text-zinc-600'}`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            className="relative rounded-3xl overflow-hidden border border-zinc-800/50 min-h-[420px]"
            style={{
              backgroundImage: `linear-gradient(to top, #0D0E1A 10%, transparent 60%), url(${activeTeacher.backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-[#0D0E1A]/40" />

            <div className="relative z-10 p-8 flex flex-col h-full justify-end space-y-6">
              <div className="flex items-start gap-5">
                <InstructorAvatar
                  icon={activeTeacher.professionIcon}
                  accentColor={activeTeacher.accentColor}
                  size="xl"
                  className="shadow-xl"
                />
                <div className="space-y-2">
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md"
                    style={{
                      color: activeTeacher.accentColor,
                      backgroundColor: `${activeTeacher.accentColor}20`,
                      border: `1px solid ${activeTeacher.accentColor}40`,
                    }}
                  >
                    Active instructor
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    {activeTeacher.name}
                  </h2>
                  <p className="text-[#A0A4C0] text-sm font-medium">
                    {activeTeacher.role}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-[#A0A4C0]">
                    <span className="flex items-center text-[#FFD600] font-bold">
                      <Star className="w-4 h-4 fill-[#FFD600] mr-1" />
                      {activeTeacher.rating.toFixed(2)}
                    </span>
                    <span className="flex items-center">
                      <Award className="w-4 h-4 mr-1 text-[#FF7A00]" />
                      {activeTeacher.reviewCount.toLocaleString()} reviews
                    </span>
                  </div>
                </div>
              </div>

              <blockquote className="flex gap-3 text-sm text-zinc-300 italic border-l-2 border-[#FF7A00] pl-4">
                <Quote className="w-5 h-5 text-[#FF7A00] shrink-0" />
                {activeTeacher.quote}
              </blockquote>

              <p className="text-[#A0A4C0] text-sm leading-relaxed max-w-2xl">
                {activeTeacher.bio}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleViewCourses(activeTeacher.id)}
                  className="px-6 py-3 bg-gradient-to-r from-[#FF7A00] to-[#FF4B91] rounded-xl font-bold text-white text-sm flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <BookOpen className="w-4 h-4" />
                  View suggested courses
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/courses')}
                  className="px-6 py-3 bg-[#12132A] border border-zinc-700 rounded-xl font-bold text-white text-sm hover:bg-[#1E2040] transition-colors"
                >
                  Browse all subjects
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
