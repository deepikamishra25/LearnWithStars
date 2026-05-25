import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Flame, Clock, Trophy, Play, Star, GraduationCap } from 'lucide-react';
import { InstructorAvatar } from '../components/InstructorAvatar';

export const DashboardPage: React.FC = () => {
  const { user, courses, teachers, enrollInCourse, activeCelebrityId } = useStore();
  const activeInstructor = teachers.find((t) => t.id === activeCelebrityId);
  const navigate = useNavigate();

  // Filter courses into enrolled and recommended
  const enrolledCourses = user 
    ? courses.filter(c => user.enrolledCourses.includes(c.id))
    : [];
  
  const recommendedCourses = user
    ? courses.filter(c => !user.enrolledCourses.includes(c.id))
    : courses.slice(0, 3);

  const handleStartLearning = (courseId: string) => {
    navigate(`/learn/${courseId}`);
  };

  // 1. Logged Out View (Landing Page)
  if (!user) {
    return (
      <div className="max-w-7xl mx-auto py-10 space-y-24">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto space-y-6 pt-10">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#FF7A00]/10 to-[#FF4B91]/10 border border-[#FF7A00]/20 px-4 py-2 rounded-full text-white text-sm font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#00E5A3] animate-ping" />
            <span className="text-[#00E5A3] uppercase tracking-wider font-bold">Transform Your Learning Path!</span>
          </div>
          
          <h1 className="hero-heading-gradient select-none">
            Learn Coding with AI Celebrities
          </h1>
          
          <p className="text-lg md:text-xl text-[#A0A4C0] max-w-2xl mx-auto leading-relaxed">
            Study Python, CSS, MERN, and more with simulated instructors like AI-Virat Kohli and AI-Salman Khan — switch your celebrity teacher anytime while you learn.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/signup"
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#FF7A00] to-[#FF4B91] rounded-full font-bold text-white shadow-lg shadow-[#FF7A00]/15 hover:shadow-pink-500/10 transition-all duration-300 transform hover:-translate-y-0.5 text-center"
            >
              Join for Free
            </Link>
            <Link
              to="/courses"
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-zinc-700/60 rounded-full font-bold text-[#e2e8f0] hover:bg-[#1E2040] hover:border-[#4B8BF5] transition-all duration-300 transform hover:-translate-y-0.5 text-center"
            >
              Browse Classes
            </Link>
          </div>
        </div>

        {/* Feature Cards Grid (Explore Our Platform) */}
        <div className="space-y-8">
          <h2 className="section-header-custom select-none">
            <span className="orange-sparkle-icon">✦</span> Explore Our Platform
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-custom-glow-orange space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FF7A00]/10 flex items-center justify-center text-[#FF7A00]">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <h3 className="text-xl font-bold text-white">Pick Your Star Teacher</h3>
              <p className="text-[#A0A4C0] text-sm leading-relaxed">
                Choose Sachin, Virat, Salman, and more as your AI coding coach — same syllabus, personality you prefer.
              </p>
            </div>

            <div className="card-custom-glow-pink space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FF4B91]/10 flex items-center justify-center text-[#FF4B91]">
                <Play className="w-6 h-6 fill-current" />
              </div>
              <h3 className="text-xl font-bold text-white">AI Voice + Video</h3>
              <p className="text-[#A0A4C0] text-sm leading-relaxed">
                Lessons feel like a real class with AI-generated voice and video — demo content, immersive UI.
              </p>
            </div>

            <div className="card-custom-glow-green space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#00E5A3]/10 flex items-center justify-center text-[#00E5A3]">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Gamified Growth</h3>
              <p className="text-[#A0A4C0] text-sm leading-relaxed">
                Log study hours, track streaks, and unlock certified academy achievement badges as you progress.
              </p>
            </div>
          </div>
        </div>

        {/* Star Teachers Highlight */}
        <div className="space-y-8">
          <h2 className="section-header-custom select-none">
            <span className="orange-sparkle-icon">✦</span> Meet Your AI Instructors
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {teachers.map((teacher) => (
              <Link
                key={teacher.id}
                to={`/select-teacher`}
                className="group flex flex-col items-center bg-[#181930] hover:bg-[#1E2040] border border-zinc-800/40 hover:border-[#FF7A00]/40 p-6 rounded-2xl text-center hover:shadow-orange-glow transition-all duration-300 hover:scale-[1.02]"
              >
                <InstructorAvatar
                  icon={teacher.professionIcon}
                  accentColor={teacher.accentColor}
                  size="lg"
                  className="mb-4 group-hover:scale-105 transition-transform duration-300"
                />
                <h4 className="font-bold text-white text-sm group-hover:text-[#FF7A00] transition-colors duration-300 truncate max-w-full">{teacher.name}</h4>
                <p className="text-[#A0A4C0] text-[10px] mt-1 line-clamp-1">{teacher.role}</p>
                
                <div className="flex items-center mt-3 text-[#FFD600] text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-[#FFD600] mr-1" />
                  <span>{teacher.rating.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Courses Preview */}
        <div className="space-y-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="section-header-custom select-none">
              <span className="orange-sparkle-icon">✦</span> Featured Masterclasses
            </h2>
            <Link to="/courses" className="text-[#4B8BF5] hover:text-[#4B8BF5]/80 text-xs font-bold uppercase tracking-wider flex items-center space-x-1">
              <span>View All Courses</span>
              <span>&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.slice(0, 3).map((course) => {
              const teacher = teachers.find(t => t.id === course.teacherId);
              return (
                <div key={course.id} className="group flex flex-col bg-[#181930] hover:bg-[#1E2040] border border-zinc-800/40 hover:border-[#FF4B91]/40 rounded-2xl overflow-hidden hover:shadow-pink-glow transition-all duration-300">
                  <div className="relative h-44 overflow-hidden shrink-0">
                    <img src={course.coverImage} alt={course.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E1A] via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 bg-[#12132A] text-zinc-300 border border-zinc-800 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      {course.category}
                    </span>
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        {teacher && (
                          <InstructorAvatar
                            icon={teacher.professionIcon}
                            accentColor={teacher.accentColor}
                            size="xs"
                          />
                        )}
                        <span className="text-xs text-[#A0A4C0] font-medium">{teacher?.name}</span>
                      </div>
                      <h3 className="font-bold text-base text-white group-hover:text-[#FF4B91] transition-colors duration-300 leading-snug">
                        {course.title}
                      </h3>
                      <p className="text-[#A0A4C0] text-xs line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-zinc-800/40 pt-4 text-[11px] text-[#A0A4C0]">
                      <span>{course.duration}</span>
                      <Link
                        to="/login"
                        className="px-3.5 py-1.5 bg-[#4B8BF5] hover:bg-[#4B8BF5]/90 text-white font-bold rounded-lg transition-colors duration-300"
                      >
                        Enroll
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    );
  }

  // 2. Logged In Student Dashboard
  return (
    <div className="max-w-7xl mx-auto py-6 space-y-12">
      {/* Student Welcome Hero */}
      <div className="bg-[#181930] border border-zinc-800/40 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-card-glow hover:border-[#4B8BF5]/30 transition-all duration-300">
        <div className="space-y-2">
          <span className="text-[#00E5A3] text-xs font-bold tracking-widest uppercase">Student Workspace</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Welcome back, <span className="text-gradient-gold-purple">{user.name}</span>!
          </h1>
          <p className="text-[#A0A4C0] text-xs sm:text-sm max-w-xl">
            {activeInstructor
              ? `Learning with ${activeInstructor.name} — open any course and tap Switch on the lesson to change instructor.`
              : 'Pick an instructor on Star Tutors, then resume your courses.'}
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 w-full md:w-auto">
          <div className="bg-[#12132A] border border-zinc-800/40 p-4 rounded-xl text-center space-y-1">
            <div className="flex justify-center text-[#FF7A00]">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <span className="block text-lg font-bold text-white">{user.learningStreak}</span>
            <span className="block text-[9px] text-[#A0A4C0] font-bold uppercase tracking-wider">Streak</span>
          </div>

          <div className="bg-[#12132A] border border-zinc-800/40 p-4 rounded-xl text-center space-y-1">
            <div className="flex justify-center text-[#FF4B91]">
              <Clock className="w-5 h-5" />
            </div>
            <span className="block text-lg font-bold text-white">{user.learningTime}m</span>
            <span className="block text-[9px] text-[#A0A4C0] font-bold uppercase tracking-wider">Mins</span>
          </div>

          <div className="bg-[#12132A] border border-zinc-800/40 p-4 rounded-xl text-center space-y-1">
            <div className="flex justify-center text-[#00E5A3]">
              <Trophy className="w-5 h-5" />
            </div>
            <span className="block text-lg font-bold text-white">{user.badges.length}</span>
            <span className="block text-[9px] text-[#A0A4C0] font-bold uppercase tracking-wider">Badges</span>
          </div>
        </div>
      </div>

      {/* Enrolled Courses */}
      <div className="space-y-6">
        <h2 className="section-header-custom select-none">
          <span className="orange-sparkle-icon">✦</span> Courses In Progress
        </h2>

        {enrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {enrolledCourses.map((course) => {
              const instructor =
                activeInstructor ?? teachers.find((t) => t.id === course.teacherId);
              
              // Calculate completion percentage
              const totalLessons = course.syllabus.flatMap(s => s.lessons.map(l => l.id));
              const completedInCourse = totalLessons.filter(id => user.completedLessons.includes(id)).length;
              const progressPercentage = totalLessons.length > 0 
                ? Math.round((completedInCourse / totalLessons.length) * 100) 
                : 0;

              return (
                <div key={course.id} className="bg-[#181930] p-6 rounded-2xl border border-zinc-800/40 flex flex-col sm:flex-row gap-6 hover:bg-[#1E2040] hover:border-[#4B8BF5]/40 hover:shadow-card-glow transition-all duration-300">
                  <div className="w-full sm:w-40 h-28 rounded-xl overflow-hidden relative shrink-0">
                    <img src={course.coverImage} alt={course.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/25" />
                  </div>

                  <div className="flex-grow flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <span className="text-[9px] text-[#FF4B91] font-bold tracking-widest uppercase">{course.category}</span>
                      <h3 className="font-extrabold text-white text-base leading-tight">{course.title}</h3>
                      <p className="text-[11px] text-[#A0A4C0]">
                        Instructor: {instructor?.name}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-[#A0A4C0]">
                        <span>Progress</span>
                        <span className="font-semibold text-white">{progressPercentage}%</span>
                      </div>
                      <div className="w-full h-1 bg-[#12132A] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#FF7A00] to-[#FF4B91] rounded-full transition-all duration-500" 
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartLearning(course.id)}
                      className="w-full py-2 bg-[#12132A] hover:bg-[#4B8BF5] text-white hover:text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-2 border border-zinc-800 hover:border-transparent transition-all duration-300"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{progressPercentage > 0 ? 'Resume Course' : 'Start Course'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#181930] border border-zinc-800/40 p-8 rounded-3xl text-center space-y-4 max-w-lg mx-auto">
            <GraduationCap className="w-12 h-12 text-[#A0A4C0] mx-auto" />
            <h3 className="font-bold text-white text-base">No Enrolled Classes</h3>
            <p className="text-[#A0A4C0] text-xs">
              Explore the masterclass catalog, enroll with a single click, and start learning from the stars.
            </p>
            <Link to="/courses" className="inline-block px-5 py-2.5 bg-[#4B8BF5] text-white font-bold text-xs rounded-xl hover:bg-[#4B8BF5]/90 transition-all shadow-md shadow-blue-500/10">
              Find Masterclasses
            </Link>
          </div>
        )}
      </div>

      {/* Suggested Classes */}
      {recommendedCourses.length > 0 && (
        <div className="space-y-6">
          <h2 className="section-header-custom select-none">
            <span className="orange-sparkle-icon">✦</span> Recommended Masterclasses
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommendedCourses.map((course) => {
              const teacher =
                activeInstructor ?? teachers.find((t) => t.id === course.teacherId);
              return (
                <div key={course.id} className="group flex flex-col bg-[#181930] hover:bg-[#1E2040] border border-zinc-800/40 hover:border-[#4B8BF5]/40 rounded-2xl overflow-hidden hover:shadow-card-glow transition-all duration-300">
                  <div className="relative h-40 overflow-hidden shrink-0">
                    <img src={course.coverImage} alt={course.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E1A] via-transparent to-transparent" />
                  </div>

                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        {teacher && (
                          <InstructorAvatar
                            icon={teacher.professionIcon}
                            accentColor={teacher.accentColor}
                            size="xs"
                          />
                        )}
                        <span className="text-xs text-[#A0A4C0] font-medium">{teacher?.name}</span>
                      </div>
                      <h3 className="font-bold text-sm text-white group-hover:text-[#4B8BF5] transition-colors duration-300 leading-snug">
                        {course.title}
                      </h3>
                      <p className="text-[#A0A4C0] text-xs line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-zinc-800/40 pt-4 text-[11px] text-[#A0A4C0]">
                      <span>{course.duration}</span>
                      <button
                        onClick={() => enrollInCourse(course.id)}
                        className="px-3.5 py-1.5 bg-[#12132A] hover:bg-[#4B8BF5] hover:text-white text-zinc-300 font-bold rounded-lg border border-zinc-800 hover:border-transparent transition-all duration-300"
                      >
                        Enroll
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
