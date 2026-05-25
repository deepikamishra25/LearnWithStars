import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Course, AI_Teacher, Badge } from '../data/mockData';
import {
  courses,
  teachers,
  initialBadges,
  lessonCelebrityMedia,
} from '../data/mockData';
import type { UserRole } from '../auth/types';
import {
  SEED_STUDENT_ACCOUNTS,
  findStudentAccount,
  emailTaken,
  isAdminEmail,
  normalizeEmail,
  normalizePassword,
} from '../auth/studentAuth';
import {
  loadAllStudentAccounts,
  persistStudentAccountRegistry,
} from '../auth/accountStorage';
import type { StudentAccount } from '../auth/types';

export { lessonCelebrityMedia };

export interface User {
  name: string;
  email: string;
  role: UserRole;
  enrolledCourses: string[];
  completedLessons: string[];
  quizScores: Record<string, number>;
  badges: string[];
  learningStreak: number;
  learningTime: number;
}

interface StoreState {
  user: User | null;
  studentAccounts: StudentAccount[];
  teachers: AI_Teacher[];
  courses: Course[];
  badges: Badge[];
  activeCourseId: string | null;
  activeLessonId: string | null;
  /** Learner's chosen AI celebrity instructor (overrides course default) */
  activeCelebrityId: string | null;
  visitedCelebrities: string[];

  login: (email: string, password: string) => { ok: boolean; error?: string };
  signup: (
    email: string,
    password: string,
    name: string
  ) => { ok: boolean; error?: string };
  logout: () => void;

  enrollInCourse: (courseId: string) => void;
  completeLesson: (lessonId: string, courseId: string) => void;
  submitQuizScore: (lessonId: string, scorePercentage: number) => void;
  setActiveCourse: (courseId: string | null) => void;
  setActiveLesson: (lessonId: string | null) => void;
  setActiveCelebrity: (celebrityId: string | null) => void;
  resetProgress: () => void;
}

export const selectIsStudent = (state: StoreState): boolean =>
  state.user !== null && state.user.role === 'student';

function profileFromAccount(account: StudentAccount): User {
  return {
    name: account.name,
    email: normalizeEmail(account.email),
    role: 'student',
    enrolledCourses: [],
    completedLessons: [],
    quizScores: {},
    badges: [],
    learningStreak: 1,
    learningTime: 0,
  };
}

function mergeProfileWithExisting(
  account: StudentAccount,
  existing: User | null
): User {
  if (
    existing &&
    normalizeEmail(existing.email) === normalizeEmail(account.email)
  ) {
    return { ...existing, name: account.name, role: 'student' };
  }
  return profileFromAccount(account);
}

const demoProfile: User = {
  name: 'Alex Star',
  email: 'student@learnwithstars.com',
  role: 'student',
  enrolledCourses: ['python-fundamentals'],
  completedLessons: [],
  quizScores: {},
  badges: ['first-steps'],
  learningStreak: 3,
  learningTime: 45,
};

const DEFAULT_CELEBRITY_ID = 'ai-virat';

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      user: null,
      studentAccounts: loadAllStudentAccounts(),
      teachers: teachers,
      courses: courses,
      badges: initialBadges,
      activeCourseId: null,
      activeLessonId: null,
      activeCelebrityId: DEFAULT_CELEBRITY_ID,
      visitedCelebrities: [],

      login: (email, password) => {
        if (isAdminEmail(email)) {
          return {
            ok: false,
            error:
              'Admin accounts must sign in at the Admin App (localhost:5174).',
          };
        }

        const accounts = loadAllStudentAccounts();
        const account = findStudentAccount(accounts, email, password);
        if (!account) {
          return { ok: false, error: 'Invalid student email or password.' };
        }

        const existing = get().user;
        let profile = mergeProfileWithExisting(account, existing);
        if (
          normalizeEmail(account.email) === 'student@learnwithstars.com' &&
          profile.enrolledCourses.length === 0 &&
          profile.completedLessons.length === 0
        ) {
          profile = { ...demoProfile, name: account.name };
        }
        const badgesUnlocked = profile.badges.length > 0;

        set({
          user: profile,
          badges: get().badges.map((b) =>
            badgesUnlocked && profile.badges.includes(b.id)
              ? { ...b, unlocked: true }
              : b
          ),
        });

        set({ studentAccounts: accounts });
        return { ok: true };
      },

      signup: (email, password, name) => {
        if (isAdminEmail(email)) {
          return {
            ok: false,
            error: 'Cannot register an admin email on the student platform.',
          };
        }

        if (password.length < 6) {
          return { ok: false, error: 'Password must be at least 6 characters.' };
        }

        const accounts = loadAllStudentAccounts();
        if (emailTaken(accounts, email)) {
          return {
            ok: false,
            error: 'An account with this email already exists.',
          };
        }

        const account: StudentAccount = {
          email: normalizeEmail(email),
          password: normalizePassword(password),
          name: name.trim(),
        };

        const nextAccounts = [...accounts, account];
        persistStudentAccountRegistry(nextAccounts);

        set((state) => ({
          studentAccounts: nextAccounts,
          user: profileFromAccount(account),
          activeCelebrityId: state.activeCelebrityId ?? DEFAULT_CELEBRITY_ID,
        }));

        return { ok: true };
      },

      logout: () =>
        set({
          user: null,
          activeCourseId: null,
          activeLessonId: null,
        }),

      enrollInCourse: (courseId) =>
        set((state) => {
          if (!selectIsStudent(state)) return {};
          if (state.user!.enrolledCourses.includes(courseId)) return {};

          const enrolled = [...state.user!.enrolledCourses, courseId];
          const badgesUnlocked = [...state.user!.badges];
          if (!badgesUnlocked.includes('first-steps')) {
            badgesUnlocked.push('first-steps');
          }

          return {
            user: {
              ...state.user!,
              enrolledCourses: enrolled,
              badges: badgesUnlocked,
            },
            badges: state.badges.map((b) =>
              badgesUnlocked.includes(b.id) ? { ...b, unlocked: true } : b
            ),
          };
        }),

      completeLesson: (lessonId, courseId) =>
        set((state) => {
          if (!selectIsStudent(state)) return {};
          if (state.user!.completedLessons.includes(lessonId)) return {};

          const completed = [...state.user!.completedLessons, lessonId];
          const badgesUnlocked = [...state.user!.badges];

          if (!badgesUnlocked.includes('lesson-completed')) {
            badgesUnlocked.push('lesson-completed');
          }

          const course = state.courses.find((c) => c.id === courseId);
          if (course) {
            const allLessonIds = course.syllabus.flatMap((s) =>
              s.lessons.map((l) => l.id)
            );
            if (
              allLessonIds.every((id) => completed.includes(id)) &&
              !badgesUnlocked.includes('course-completed')
            ) {
              badgesUnlocked.push('course-completed');
            }
          }

          return {
            user: {
              ...state.user!,
              completedLessons: completed,
              badges: badgesUnlocked,
              learningTime: state.user!.learningTime + 15,
            },
            badges: state.badges.map((b) =>
              badgesUnlocked.includes(b.id) ? { ...b, unlocked: true } : b
            ),
          };
        }),

      submitQuizScore: (lessonId, scorePercentage) =>
        set((state) => {
          if (!selectIsStudent(state)) return {};

          const currentScores = {
            ...state.user!.quizScores,
            [lessonId]: scorePercentage,
          };
          const badgesUnlocked = [...state.user!.badges];

          if (
            scorePercentage === 100 &&
            !badgesUnlocked.includes('perfect-quiz')
          ) {
            badgesUnlocked.push('perfect-quiz');
          }

          return {
            user: {
              ...state.user!,
              quizScores: currentScores,
              badges: badgesUnlocked,
            },
            badges: state.badges.map((b) =>
              badgesUnlocked.includes(b.id) ? { ...b, unlocked: true } : b
            ),
          };
        }),

      setActiveCourse: (courseId) => set({ activeCourseId: courseId }),

      setActiveLesson: (lessonId) => set({ activeLessonId: lessonId }),

      setActiveCelebrity: (celebrityId) =>
        set((state) => {
          if (!celebrityId) {
            return { activeCelebrityId: null };
          }

          const visited = state.visitedCelebrities.includes(celebrityId)
            ? state.visitedCelebrities
            : [...state.visitedCelebrities, celebrityId];

          const badgesUnlocked = state.user ? [...state.user.badges] : [];
          if (
            state.user &&
            visited.length === state.teachers.length &&
            !badgesUnlocked.includes('teacher-explorer')
          ) {
            badgesUnlocked.push('teacher-explorer');
          }

          return {
            activeCelebrityId: celebrityId,
            visitedCelebrities: visited,
            user: state.user
              ? { ...state.user, badges: badgesUnlocked }
              : null,
            badges: state.badges.map((b) =>
              badgesUnlocked.includes(b.id) ? { ...b, unlocked: true } : b
            ),
          };
        }),

      resetProgress: () =>
        set((state) => {
          if (!selectIsStudent(state)) return {};
          const resetUser: User = {
            ...state.user!,
            enrolledCourses: ['python-fundamentals'],
            completedLessons: [],
            quizScores: {},
            badges: ['first-steps'],
            learningStreak: 1,
            learningTime: 0,
          };
          return {
            user: resetUser,
            badges: initialBadges.map((b) =>
              b.id === 'first-steps' ? { ...b, unlocked: true } : b
            ),
            activeCourseId: null,
            activeLessonId: null,
            visitedCelebrities: state.visitedCelebrities,
          };
        }),
    }),
    {
      name: 'learn-with-stars-user-storage',
      partialize: (state) => ({
        user: state.user,
        studentAccounts: state.studentAccounts,
        badges: state.badges,
        activeCourseId: state.activeCourseId,
        activeLessonId: state.activeLessonId,
        activeCelebrityId: state.activeCelebrityId,
        visitedCelebrities: state.visitedCelebrities,
      }),
      merge: (persisted, current) => {
        const raw = persisted as Partial<StoreState> & {
          selectedTeacherId?: string | null;
          visitedTeachers?: string[];
        };
        const merged = { ...current, ...raw };

        if (merged.user && merged.user.role !== 'student') {
          merged.user = null;
        }
        merged.studentAccounts = loadAllStudentAccounts();

        if (!merged.activeCelebrityId && raw.selectedTeacherId) {
          merged.activeCelebrityId = raw.selectedTeacherId;
        }
        if (!merged.visitedCelebrities?.length && raw.visitedTeachers?.length) {
          merged.visitedCelebrities = raw.visitedTeachers;
        }
        if (
          merged.activeCelebrityId &&
          !teachers.some((t) => t.id === merged.activeCelebrityId)
        ) {
          merged.activeCelebrityId = DEFAULT_CELEBRITY_ID;
        }

        return merged;
      },
    }
  )
);
