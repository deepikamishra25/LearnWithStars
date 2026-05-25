import { describe, it, expect } from 'vitest';
import { courses, teachers, initialBadges } from '../../data/mockData';
import type { CourseCategory } from '../../data/mockData';

const VALID_CATEGORIES: CourseCategory[] = [
  'Python',
  'CSS',
  'JavaScript',
  'React',
  'Node.js',
  'MERN',
  'SQL',
  'TypeScript',
];

describe('mock data integrity', () => {
  // Feature: learn-with-stars-platform, Property 8: Mock Data Referential Integrity
  it('every course teacherId exists in teachers', () => {
    const teacherIds = new Set(teachers.map((t) => t.id));
    for (const course of courses) {
      expect(teacherIds.has(course.teacherId)).toBe(true);
    }
  });

  // Feature: learn-with-stars-platform, Property 9: Mock Data Category Purity
  it('every course category is a valid coding category', () => {
    for (const course of courses) {
      expect(VALID_CATEGORIES).toContain(course.category);
    }
    expect(courses.length).toBeGreaterThanOrEqual(16);
  });

  // Feature: learn-with-stars-platform, Property 10: Mock Data Lesson Quiz Completeness
  it('every lesson has at least two quiz questions with four options', () => {
    for (const course of courses) {
      expect(course.syllabus.length).toBeGreaterThanOrEqual(2);
      for (const sec of course.syllabus) {
        expect(sec.lessons.length).toBeGreaterThanOrEqual(2);
        for (const lesson of sec.lessons) {
          expect(lesson.quiz?.length).toBeGreaterThanOrEqual(2);
          for (const q of lesson.quiz ?? []) {
            expect(q.options).toHaveLength(4);
            expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
            expect(q.correctAnswer).toBeLessThanOrEqual(3);
          }
        }
      }
    }
  });
});

describe('initialBadges', () => {
  it('defines five platform badges', () => {
    expect(initialBadges).toHaveLength(5);
    const ids = initialBadges.map((b) => b.id);
    expect(ids).toContain('first-steps');
    expect(ids).toContain('course-completed');
  });
});
