export type {
  CourseCategory,
  QuizQuestion,
  Lesson,
  CourseSection,
  Course,
  AI_Teacher,
} from './mockData';

export interface LearnerRecord {
  id: string;
  name: string;
  email: string;
  enrolledCourses: string[];
  completedLessons: string[];
  quizScores: Record<string, number>;
  badges: string[];
  learningStreak: number;
  learningTime: number;
}
