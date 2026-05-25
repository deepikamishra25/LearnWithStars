import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Course, AI_Teacher, Badge } from '../data/mockData';
import { courses, teachers, initialBadges } from '../data/mockData';

export interface User {
  name: string;
  email: string;
  enrolledCourses: string[];
  completedLessons: string[];
  quizScores: Record<string, number>; // lessonId -> percentage
  badges: string[]; // badgeIds
  learningStreak: number;
  learningTime: number; // in minutes
}

interface StoreState {
  user: User | null;
  teachers: AI_Teacher[];
  courses: Course[];
  badges: Badge[];
  activeCourseId: string | null;
  activeLessonId: string | null;
  selectedTeacherId: string | null;
  visitedTeachers: string[]; // Track which teachers they have viewed to unlock badge
  
  // Auth Actions
  login: (email: string, name?: string) => void;
  signup: (email: string, name: string) => void;
  logout: () => void;
  
  // Learning Actions
  enrollInCourse: (courseId: string) => void;
  completeLesson: (lessonId: string, courseId: string) => void;
  submitQuizScore: (lessonId: string, scorePercentage: number) => void;
  setActiveCourse: (courseId: string | null) => void;
  setActiveLesson: (lessonId: string | null) => void;
  selectTeacher: (teacherId: string | null) => void;
  resetProgress: () => void;
}

const defaultUser: User = {
  name: 'Alex Star',
  email: 'alex@learnwithstars.com',
  enrolledCourses: ['python-fundamentals'],
  completedLessons: [],
  quizScores: {},
  badges: ['first-steps'], // starts with first badge
  learningStreak: 3,
  learningTime: 45,
};

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      user: defaultUser,
      teachers: teachers,
      courses: courses,
      badges: initialBadges.map(b => b.id === 'first-steps' ? { ...b, unlocked: true } : b),
      activeCourseId: null,
      activeLessonId: null,
      selectedTeacherId: null,
      visitedTeachers: [],

      login: (email, name) => set((state) => {
        const newUser: User = {
          name: name || 'Star Pupil',
          email,
          enrolledCourses: ['python-fundamentals'],
          completedLessons: [],
          quizScores: {},
          badges: ['first-steps'],
          learningStreak: 1,
          learningTime: 0,
        };
        
        // Ensure first badge is unlocked
        const updatedBadges = state.badges.map(b => 
          b.id === 'first-steps' ? { ...b, unlocked: true } : b
        );

        return { 
          user: newUser,
          badges: updatedBadges
        };
      }),

      signup: (email, name) => set(() => {
        const newUser: User = {
          name,
          email,
          enrolledCourses: [],
          completedLessons: [],
          quizScores: {},
          badges: [],
          learningStreak: 1,
          learningTime: 0,
        };
        return { user: newUser };
      }),

      logout: () => set({
        user: null,
        activeCourseId: null,
        activeLessonId: null,
        selectedTeacherId: null,
      }),

      enrollInCourse: (courseId) => set((state) => {
        if (!state.user) return {};
        if (state.user.enrolledCourses.includes(courseId)) return {};

        const enrolled = [...state.user.enrolledCourses, courseId];
        
        // Unlock first-steps badge
        const badgeId = 'first-steps';
        const badgesUnlocked = [...state.user.badges];
        if (!badgesUnlocked.includes(badgeId)) {
          badgesUnlocked.push(badgeId);
        }

        const updatedBadges = state.badges.map(b => 
          badgesUnlocked.includes(b.id) ? { ...b, unlocked: true } : b
        );

        return {
          user: {
            ...state.user,
            enrolledCourses: enrolled,
            badges: badgesUnlocked
          },
          badges: updatedBadges
        };
      }),

      completeLesson: (lessonId, courseId) => set((state) => {
        if (!state.user) return {};
        if (state.user.completedLessons.includes(lessonId)) return {};

        const completed = [...state.user.completedLessons, lessonId];
        const badgesUnlocked = [...state.user.badges];
        
        // Unlock first milestone badge
        if (!badgesUnlocked.includes('lesson-completed')) {
          badgesUnlocked.push('lesson-completed');
        }

        // Check if entire course is completed
        const course = state.courses.find(c => c.id === courseId);
        if (course) {
          const allLessonIds = course.syllabus.flatMap(s => s.lessons.map(l => l.id));
          const allCompleted = allLessonIds.every(id => completed.includes(id));
          
          if (allCompleted && !badgesUnlocked.includes('course-completed')) {
            badgesUnlocked.push('course-completed');
          }
        }

        const updatedBadges = state.badges.map(b => 
          badgesUnlocked.includes(b.id) ? { ...b, unlocked: true } : b
        );

        return {
          user: {
            ...state.user,
            completedLessons: completed,
            badges: badgesUnlocked,
            learningTime: state.user.learningTime + 15, // Add 15 minutes of learning time
          },
          badges: updatedBadges
        };
      }),

      submitQuizScore: (lessonId, scorePercentage) => set((state) => {
        if (!state.user) return {};
        
        const currentScores = { ...state.user.quizScores, [lessonId]: scorePercentage };
        const badgesUnlocked = [...state.user.badges];

        // Unlock brilliant-mind badge if 100%
        if (scorePercentage === 100 && !badgesUnlocked.includes('perfect-quiz')) {
          badgesUnlocked.push('perfect-quiz');
        }

        const updatedBadges = state.badges.map(b => 
          badgesUnlocked.includes(b.id) ? { ...b, unlocked: true } : b
        );

        return {
          user: {
            ...state.user,
            quizScores: currentScores,
            badges: badgesUnlocked
          },
          badges: updatedBadges
        };
      }),

      setActiveCourse: (courseId) => set({ activeCourseId: courseId }),
      
      setActiveLesson: (lessonId) => set({ activeLessonId: lessonId }),

      selectTeacher: (teacherId) => set((state) => {
        if (!teacherId) return { selectedTeacherId: null };

        const visited = state.visitedTeachers.includes(teacherId)
          ? state.visitedTeachers
          : [...state.visitedTeachers, teacherId];

        const badgesUnlocked = state.user ? [...state.user.badges] : [];
        
        // If they have visited all 5 teachers, unlock master-apprentice
        if (visited.length === state.teachers.length && !badgesUnlocked.includes('teacher-explorer') && state.user) {
          badgesUnlocked.push('teacher-explorer');
        }

        const updatedBadges = state.badges.map(b => 
          badgesUnlocked.includes(b.id) ? { ...b, unlocked: true } : b
        );

        return {
          selectedTeacherId: teacherId,
          visitedTeachers: visited,
          user: state.user ? { ...state.user, badges: badgesUnlocked } : null,
          badges: updatedBadges
        };
      }),

      resetProgress: () => set({
        user: defaultUser,
        badges: initialBadges.map(b => b.id === 'first-steps' ? { ...b, unlocked: true } : b),
        activeCourseId: null,
        activeLessonId: null,
        selectedTeacherId: null,
        visitedTeachers: [],
      }),
    }),
    {
      name: 'learn-with-stars-storage',
    }
  )
);
