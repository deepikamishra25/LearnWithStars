import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { calculateProgress } from '../utils/calculations';
import { Search, Play, GraduationCap, X } from 'lucide-react';
import { PageHeader } from '@learnwithstars/shared-ui';
import { InstructorAvatar } from '../components/InstructorAvatar';

export const CoursesPage: React.FC = () => {
  const { courses, teachers, user, enrollInCourse, activeCelebrityId } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [teacherFilterId, setTeacherFilterId] = useState<string | null>(null);

  // Read filter state from route navigation
  useEffect(() => {
    if (location.state && (location.state as any).filterTeacherId) {
      setTeacherFilterId((location.state as any).filterTeacherId);
      // Clear location state to avoid sticky filter on reload
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Read search query from URL parameter if passed from layout header search
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchVal = params.get('search');
    if (searchVal) {
      setSearchQuery(searchVal);
      // Clear search param to avoid sticky search on navigations
      navigate(location.pathname, { replace: true });
    }
  }, [location.search, navigate, location.pathname]);

  const categories = [
    'All',
    'Python',
    'CSS',
    'JavaScript',
    'React',
    'Node.js',
    'MERN',
    'SQL',
    'TypeScript',
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesTeacher = !teacherFilterId || course.teacherId === teacherFilterId;
    return matchesSearch && matchesCategory && matchesTeacher;
  });

  const handleEnroll = (courseId: string) => {
    if (!user) {
      navigate('/login');
      return;
    }
    enrollInCourse(courseId);
  };

  const handleLearn = (courseId: string) => {
    navigate(`/learn/${courseId}`);
  };

  const activeFilterTeacher = teachers.find(t => t.id === teacherFilterId);
  const activeInstructor = teachers.find((t) => t.id === activeCelebrityId);

  return (
    <div className="max-w-7xl mx-auto py-6 space-y-10 animate-fade-in">
      <PageHeader title="Coding Courses" />
      <p className="text-[#A0A4C0] text-xs sm:text-sm max-w-xl -mt-6">
        Python, CSS, JavaScript, React, Node.js, MERN, SQL, and TypeScript — taught by AI celebrity instructors.
        {activeInstructor && (
          <span className="block mt-1 text-[#00E5A3] font-semibold">
            Your instructor: {activeInstructor.name} — change on Learn page or Star Tutors.
          </span>
        )}
      </p>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-[#12132A] p-4 rounded-2xl border border-zinc-800/40">
        {/* Category Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-[#4B8BF5] text-white shadow-md shadow-blue-500/10'
                  : 'bg-[#181930] text-[#A0A4C0] border border-zinc-800/40 hover:bg-[#1E2040] hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative flex-grow md:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A4C0]" />
          <input
            type="text"
            placeholder="Search classes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#181930] border border-zinc-800/40 text-xs text-white placeholder-zinc-550 focus:outline-none focus:border-[#4B8BF5]/60 focus:ring-1 focus:ring-[#4B8BF5]/30 transition-all"
          />
        </div>
      </div>

      {/* Active Teacher Filter Indicator */}
      {teacherFilterId && activeFilterTeacher && (
        <div className="inline-flex items-center space-x-2 bg-[#FF7A00]/10 border border-[#FF7A00]/20 px-3.5 py-1.5 rounded-xl text-xs text-[#FF7A00] font-semibold">
          <span>Showing masterclasses by {activeFilterTeacher.name}</span>
          <button 
            onClick={() => setTeacherFilterId(null)}
            className="hover:text-white p-0.5 rounded-md hover:bg-zinc-800 transition-all"
            title="Clear filter"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => {
            const teacher = teachers.find((t) => t.id === course.teacherId);
            const isEnrolled = user?.enrolledCourses.includes(course.id);
            
            // Calculate completion progress
            let progressPercentage = 0;
            if (isEnrolled && user) {
              const totalLessons = course.syllabus.flatMap(s => s.lessons.map(l => l.id));
              const completedInCourse = totalLessons.filter(id => user.completedLessons.includes(id)).length;
              progressPercentage = calculateProgress(
                completedInCourse,
                totalLessons.length
              );
            }

            const categoryGlow: Partial<Record<string, string>> = {
              Python: 'hover:border-[#FF7A00]/40 hover:shadow-orange-glow',
              CSS: 'hover:border-[#FF4B91]/40 hover:shadow-pink-glow',
              JavaScript: 'hover:border-[#FFD600]/40 hover:shadow-card-glow',
              React: 'hover:border-[#4B8BF5]/40 hover:shadow-card-glow',
              'Node.js': 'hover:border-[#00E5A3]/40 hover:shadow-green-glow',
              MERN: 'hover:border-[#A855F7]/40 hover:shadow-card-glow',
              SQL: 'hover:border-[#00BCD4]/40 hover:shadow-card-glow',
              TypeScript: 'hover:border-[#3178C6]/40 hover:shadow-card-glow',
            };
            const glowClass =
              categoryGlow[course.category] ??
              'hover:border-[#4B8BF5]/40 hover:shadow-card-glow';

            return (
              <div
                key={course.id}
                className={`group flex flex-col bg-[#181930] hover:bg-[#1E2040] border border-zinc-800/40 rounded-2xl overflow-hidden transition-all duration-300 shadow-lg ${glowClass} hover:scale-[1.01]`}
              >
                {/* Cover Image */}
                <div className="relative h-44 sm:h-48 overflow-hidden shrink-0">
                  <img
                    src={course.coverImage}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E1A] via-transparent to-transparent" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 bg-[#12132A] text-zinc-300 border border-zinc-800/40 text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {course.category}
                  </span>

                  {/* Level Pill */}
                  <span className="absolute top-4 right-4 bg-[#FF7A00]/10 text-[#FF7A00] border border-[#FF7A00]/25 text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {course.level}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    {/* Instructor Info */}
                    <div className="flex items-center space-x-2">
                      {teacher && (
                        <InstructorAvatar
                          icon={teacher.professionIcon}
                          accentColor={teacher.accentColor}
                          size="xs"
                        />
                      )}
                      <span className="text-xs text-[#A0A4C0] font-semibold">{teacher?.name}</span>
                    </div>

                    <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-white transition-colors duration-300 leading-snug">
                      {course.title}
                    </h3>
                    
                    <p className="text-[#A0A4C0] text-xs leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  {/* Progress bar for enrolled */}
                  {isEnrolled && (
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-bold text-[#A0A4C0]">
                        <span>Progress</span>
                        <span className="text-white">{progressPercentage}%</span>
                      </div>
                      <div className="w-full h-1 bg-[#12132A] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#FF7A00] to-[#FF4B91] rounded-full transition-all duration-300"
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Bottom Action Area */}
                  <div className="flex items-center justify-between border-t border-zinc-800/40 pt-4">
                    <span className="text-xs text-[#A0A4C0] font-semibold">{course.duration}</span>
                    
                    {isEnrolled ? (
                      <button
                        onClick={() => handleLearn(course.id)}
                        className="px-4 py-2 bg-gradient-to-r from-[#FF4B91]/10 to-[#FF4B91]/20 hover:from-[#FF4B91] hover:to-[#FF4B91]/95 text-[#FF4B91] hover:text-white text-xs font-bold rounded-xl border border-[#FF4B91]/30 hover:border-transparent flex items-center space-x-1.5 transition-all duration-300"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Resume</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEnroll(course.id)}
                        className="px-4 py-2 bg-[#12132A] hover:bg-[#4B8BF5] text-zinc-300 hover:text-white font-bold text-xs rounded-xl border border-zinc-800 hover:border-transparent flex items-center space-x-1.5 transition-all duration-300"
                      >
                        <GraduationCap className="w-3.5 h-3.5" />
                        <span>Enroll</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-[#181930] border border-zinc-800/40 p-12 rounded-3xl text-center space-y-4 max-w-md mx-auto">
          <Search className="w-10 h-10 text-[#A0A4C0] mx-auto" />
          <h3 className="font-bold text-white text-base">No Masterclasses Found</h3>
          <p className="text-[#A0A4C0] text-xs">
            Try adjusting your search query or choosing another category index filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setTeacherFilterId(null);
            }}
            className="px-4 py-2 bg-[#12132A] hover:bg-[#1E2040] border border-zinc-800/50 text-[#A0A4C0] hover:text-white text-xs font-bold rounded-xl"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};
