import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AI_Teacher, Course, CourseSection, Lesson } from '../data/mockData';
import { courses as seedCourses, teachers as seedTeachers } from '../data/mockData';
import type { LearnerRecord } from '../data/types';
import type { AdminSession } from '../auth/types';
import {
  validateAdminCredentials,
  isStudentPortalEmail,
  normalizeEmail,
} from '../auth/adminAuth';

export const selectIsAdmin = (state: { admin: AdminSession | null }): boolean =>
  state.admin !== null &&
  state.admin.role === 'admin' &&
  state.admin.isAuthenticated === true;

const seedLearners: LearnerRecord[] = [
  {
    id: 'learner-1',
    name: 'Alex Star',
    email: 'alex@learnwithstars.com',
    enrolledCourses: ['python-fundamentals', 'react-fundamentals'],
    completedLessons: ['linus-py-1', 'linus-py-2', 'ada-react-1'],
    quizScores: { 'linus-py-1': 100, 'linus-py-2': 50 },
    badges: ['first-steps', 'lesson-completed'],
    learningStreak: 3,
    learningTime: 45,
  },
  {
    id: 'learner-2',
    name: 'Jordan Code',
    email: 'jordan@example.com',
    enrolledCourses: ['javascript-zero-to-hero'],
    completedLessons: ['ada-js-1'],
    quizScores: { 'ada-js-1': 75 },
    badges: ['first-steps'],
    learningStreak: 1,
    learningTime: 15,
  },
  {
    id: 'learner-3',
    name: 'Sam Dev',
    email: 'sam@example.com',
    enrolledCourses: ['sql-for-developers', 'nodejs-express-essentials'],
    completedLessons: ['grace-sql-1', 'grace-sql-2', 'grace-node-1'],
    quizScores: {},
    badges: ['first-steps', 'lesson-completed'],
    learningStreak: 5,
    learningTime: 90,
  },
  {
    id: 'learner-4',
    name: 'Riley TS',
    email: 'riley@example.com',
    enrolledCourses: ['typescript-fundamentals'],
    completedLessons: [],
    quizScores: {},
    badges: [],
    learningStreak: 0,
    learningTime: 0,
  },
  {
    id: 'learner-5',
    name: 'Casey Fullstack',
    email: 'casey@example.com',
    enrolledCourses: ['fullstack-mern-development'],
    completedLessons: ['dennis-mern-1'],
    quizScores: { 'dennis-mern-1': 100 },
    badges: ['first-steps', 'perfect-quiz'],
    learningStreak: 2,
    learningTime: 30,
  },
];

interface AdminState {
  admin: AdminSession | null;
  teachers: AI_Teacher[];
  courses: Course[];
  learners: LearnerRecord[];

  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;

  addCourse: (course: Omit<Course, 'id' | 'enrolledCount'>) => void;
  updateCourse: (id: string, updates: Partial<Course>) => void;
  deleteCourse: (id: string) => void;

  addTeacher: (teacher: Omit<AI_Teacher, 'id' | 'reviewCount'>) => void;
  updateTeacher: (id: string, updates: Partial<AI_Teacher>) => void;
  deleteTeacher: (id: string) => void;

  addLesson: (
    courseId: string,
    sectionTitle: string,
    lesson: Omit<Lesson, 'id'>
  ) => void;
  updateLesson: (
    courseId: string,
    lessonId: string,
    updates: Partial<Lesson>
  ) => void;
  deleteLesson: (courseId: string, lessonId: string) => void;

  resetLearnerProgress: (learnerId: string) => void;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function uniqueId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}`;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      admin: null,
      teachers: [...seedTeachers],
      courses: [...seedCourses],
      learners: [...seedLearners],

      login: (email, password) => {
        if (isStudentPortalEmail(email)) {
          return {
            ok: false,
            error:
              'Student accounts must sign in at the User App (localhost:5173).',
          };
        }

        if (!validateAdminCredentials(email, password)) {
          return { ok: false, error: 'Invalid admin email or password.' };
        }

        set({
          admin: {
            email: normalizeEmail(email),
            role: 'admin',
            isAuthenticated: true,
          },
        });
        return { ok: true };
      },

      logout: () => set({ admin: null }),

      addCourse: (course) =>
        set((state) => ({
          courses: [
            ...state.courses,
            {
              ...course,
              id: slugify(course.title) || uniqueId('course'),
              enrolledCount: 0,
            },
          ],
        })),

      updateCourse: (id, updates) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === id ? { ...c, ...updates, id } : c
          ),
        })),

      deleteCourse: (id) =>
        set((state) => ({
          courses: state.courses.filter((c) => c.id !== id),
        })),

      addTeacher: (teacher) =>
        set((state) => ({
          teachers: [
            ...state.teachers,
            {
              ...teacher,
              id: slugify(teacher.name) || uniqueId('teacher'),
              reviewCount: 0,
            },
          ],
        })),

      updateTeacher: (id, updates) =>
        set((state) => ({
          teachers: state.teachers.map((t) =>
            t.id === id ? { ...t, ...updates, id } : t
          ),
        })),

      deleteTeacher: (id) => set((state) => ({
        teachers: state.teachers.filter((t) => t.id !== id),
        courses: state.courses.filter((c) => c.teacherId !== id),
      })),

      addLesson: (courseId, sectionTitle, lesson) =>
        set((state) => ({
          courses: state.courses.map((course) => {
            if (course.id !== courseId) return course;
            const lessonId = uniqueId('lesson');
            const newLesson: Lesson = { ...lesson, id: lessonId };
            const sectionIndex = course.syllabus.findIndex(
              (s) => s.title === sectionTitle
            );
            if (sectionIndex >= 0) {
              const syllabus = [...course.syllabus];
              syllabus[sectionIndex] = {
                ...syllabus[sectionIndex],
                lessons: [...syllabus[sectionIndex].lessons, newLesson],
              };
              return { ...course, syllabus };
            }
            const newSection: CourseSection = {
              title: sectionTitle,
              lessons: [newLesson],
            };
            return { ...course, syllabus: [...course.syllabus, newSection] };
          }),
        })),

      updateLesson: (courseId, lessonId, updates) =>
        set((state) => ({
          courses: state.courses.map((course) => {
            if (course.id !== courseId) return course;
            return {
              ...course,
              syllabus: course.syllabus.map((section) => ({
                ...section,
                lessons: section.lessons.map((l) =>
                  l.id === lessonId ? { ...l, ...updates, id: lessonId } : l
                ),
              })),
            };
          }),
        })),

      deleteLesson: (courseId, lessonId) =>
        set((state) => ({
          courses: state.courses.map((course) => {
            if (course.id !== courseId) return course;
            return {
              ...course,
              syllabus: course.syllabus
                .map((section) => ({
                  ...section,
                  lessons: section.lessons.filter((l) => l.id !== lessonId),
                }))
                .filter((section) => section.lessons.length > 0),
            };
          }),
        })),

      resetLearnerProgress: (learnerId) =>
        set((state) => ({
          learners: state.learners.map((l) =>
            l.id === learnerId
              ? {
                  ...l,
                  completedLessons: [],
                  quizScores: {},
                  badges: [],
                  learningStreak: 0,
                  learningTime: 0,
                }
              : l
          ),
        })),
    }),
    {
      name: 'learn-with-stars-admin-storage',
      merge: (persisted, current) => {
        const merged = { ...current, ...(persisted as Partial<AdminState>) };
        if (merged.admin && merged.admin.role !== 'admin') {
          merged.admin = null;
        }
        return merged;
      },
    }
  )
);
