import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  calculateProgress,
  calculateQuizScore,
  formatTime,
} from '../calculations';

describe('calculations', () => {
  describe('calculateProgress', () => {
    it('handles known examples', () => {
      expect(calculateProgress(0, 4)).toBe(0);
      expect(calculateProgress(2, 4)).toBe(50);
      expect(calculateProgress(4, 4)).toBe(100);
      expect(calculateProgress(1, 3)).toBe(33);
      expect(calculateProgress(0, 0)).toBe(0);
    });

    // Feature: learn-with-stars-platform, Property 3: Progress Percentage Invariant
    it('returns integer in [0, 100] for valid inputs', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 1, max: 100 }),
          fc.integer({ min: 0, max: 100 }),
          (total, completedRaw) => {
            const completed = completedRaw % (total + 1);
            const result = calculateProgress(completed, total);
            expect(result).toBeGreaterThanOrEqual(0);
            expect(result).toBeLessThanOrEqual(100);
            expect(Number.isInteger(result)).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    // Feature: learn-with-stars-platform, Property 4: Progress Monotonicity
    it('is monotonic as completed count increases', () => {
      fc.assert(
        fc.property(fc.integer({ min: 1, max: 50 }), (total) => {
          let prev = -1;
          for (let completed = 0; completed <= total; completed++) {
            const current = calculateProgress(completed, total);
            expect(current).toBeGreaterThanOrEqual(prev);
            prev = current;
          }
        }),
        { numRuns: 100 }
      );
    });
  });

  describe('calculateQuizScore', () => {
    it('handles known examples', () => {
      expect(calculateQuizScore(0, 4)).toBe(0);
      expect(calculateQuizScore(2, 4)).toBe(50);
      expect(calculateQuizScore(3, 4)).toBe(75);
      expect(calculateQuizScore(4, 4)).toBe(100);
    });

    // Feature: learn-with-stars-platform, Property 5: Quiz Score Invariant
    it('returns integer in [0, 100] for valid inputs', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 1, max: 20 }),
          fc.integer({ min: 0, max: 20 }),
          (total, correctRaw) => {
            const correct = correctRaw % (total + 1);
            const result = calculateQuizScore(correct, total);
            expect(result).toBeGreaterThanOrEqual(0);
            expect(result).toBeLessThanOrEqual(100);
          }
        ),
        { numRuns: 100 }
      );
    });

    // Feature: learn-with-stars-platform, Property 6: Quiz Score Boundary Round-Trip
    it('returns 100 for all correct and 0 for none', () => {
      fc.assert(
        fc.property(fc.integer({ min: 1, max: 30 }), (total) => {
          expect(calculateQuizScore(total, total)).toBe(100);
          expect(calculateQuizScore(0, total)).toBe(0);
        }),
        { numRuns: 100 }
      );
    });
  });

  describe('formatTime', () => {
    it('formats seconds as MM:SS', () => {
      expect(formatTime(0)).toBe('00:00');
      expect(formatTime(65)).toBe('01:05');
      expect(formatTime(3661)).toBe('61:01');
      expect(formatTime(NaN)).toBe('00:00');
    });
  });
});
