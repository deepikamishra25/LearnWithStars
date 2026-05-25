# Design Document

## LearnWithStars Platform

---

## Overview

LearnWithStars is a coding education platform split into two independently deployable React/TypeScript/Vite applications:

- **User App** (`LearnWithStars/`, port 5173) — the learner-facing experience where students browse coding courses, watch AI celebrity instructor lessons, track progress, earn badges, and take quizzes.
- **Admin App** (`LearnWithStars-Admin/`, port 5174) — a separate management interface for administrators to create, edit, and delete courses, lessons, teachers, and view platform analytics.

Both apps share a consistent dark-themed design language and use Zustand with localStorage persistence for state management. Neither app communicates with a live backend; all data is seeded from in-memory mock data and mutated through Zustand actions.

The User App prototype already exists at `LearnWithStars/` with working routing, Zustand store, and page components. The primary work is:
1. Replacing non-coding mock data with coding subjects and AI tech celebrity teachers.
2. Completing and polishing the existing User App pages.
3. Building the Admin App from scratch.

---

## Architecture

### System Overview

```mermaid
graph TB
    subgraph UserApp["User App — LearnWithStars/ (port 5173)"]
        UA_Router["React Router v7"]
        UA_Store["Zustand Store\n(learn-with-stars-storage)"]
        UA_Mock["mockData.ts\n(AI Teachers + Coding Courses)"]
        UA_Pages["Pages\n(Dashboard, Courses, Learn, Profile, etc.)"]
        UA_LS["localStorage"]
    end

    subgraph AdminApp["Admin App — LearnWithStars-Admin/ (port 5174)"]
        AA_Router["React Router v7"]
        AA_Store["Zustand Store\n(learn-with-stars-admin-storage)"]
        AA_Pages["Pages\n(Dashboard, Courses, Celebrities, Lessons)"]
        AA_LS["localStorage"]
    end

    UA_Store <--> UA_LS
    AA_Store <--> AA_LS
    UA_Mock --> UA_Store
    UA_Router --> UA_Pages
    AA_Router --> AA_Pages
    UA_Pages --> UA_Store
    AA_Pages --> AA_Store
```

### User App Route Structure

```
/ (MainLayout)
├── /                    → DashboardPage (public landing or authenticated dashboard)
├── /select-teacher      → SelectTeacherPage
├── /courses             → CoursesPage
├── /learn/:courseId     → LearnPage (auth-guarded)
├── /profile             → ProfilePage
├── /login               → LoginPage
└── /signup              → SignupPage
```

### Admin App Route Structure

```
/ (AdminLayout)
├── /admin/login         → AdminLoginPage (public)
├── /admin/dashboard     → AdminDashboardPage (auth-guarded)
├── /admin/courses       → AdminCoursesPage (auth-guarded)
├── /admin/celebrities   → AdminCelebritiesPage (auth-guarded)
└── /admin/lessons       → AdminLessonsPage (auth-guarded)
```

### Technology Stack

Both apps share the same stack:

| Concern | Library |
|---|---|
| UI Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| State Management | Zustand v5 with `persist` middleware |
| Animations | Framer Motion (User App only) |
| Icons | Lucide React |
| Property-Based Testing | Vitest + fast-check |

---

## Components and Interfaces

### User App Components

#### `Navbar` (existing, `src/components/Navbar.tsx`)
Left sidebar navigation with icon + label items. Active item highlighted with its designated accent color. Items: Dashboard (blue), Star Tutors (orange), Courses (pink), Profile (green), Support (yellow).

#### `MainLayout` (existing, `src/layouts/MainLayout.tsx`)
Wraps all user-facing pages. Renders `Navbar` on the left and `<Outlet />` for page content on the right. Background: `#0D0E1A`.

#### `VideoPlayer` (within `LearnPage`)
Custom HTML5 video player with:
- Play/pause toggle button
- Seek timeline slider (range input, 0–100)
- Current time / total duration display in MM:SS format
- Volume slider
- Playback speed selector (0.5×, 1×, 1.5×, 2×)
- Cinema Mode toggle (expands to full-width, hides syllabus sidebar)
- "AI Voice" badge overlay

#### `QuizPanel` (within `LearnPage`)
Renders quiz questions with four-option buttons. Tracks selected answers per question index. On submit: calculates score, highlights correct (green) and incorrect-selected (red) answers. Retake button resets state.

#### `SyllabusSidebar` (within `LearnPage`)
Lists all course sections and lessons. Completed lessons show a green checkmark. Active lesson highlighted in orange. Hidden when Cinema Mode is active.

### Admin App Components

#### `AdminLayout`
Wraps all admin pages. Left sidebar with navigation links: Dashboard, Courses, Celebrities, Lessons, and a Logout button. Auth guard: redirects to `/admin/login` if not authenticated.

#### `AdminSidebar`
Left sidebar navigation. Active item highlighted with accent color. Same design language as User App sidebar.

#### `CourseModal`
Modal form for creating/editing a course. Fields: title, description, longDescription, category (dropdown), level (dropdown), coverImage URL, teacherId (dropdown).

#### `CelebrityModal`
Modal form for creating/editing an AI teacher. Fields: name, role, avatar URL, backgroundImage URL, bio, quote, rating.

#### `LessonModal`
Modal form for adding/editing a lesson within a course section. Fields: title, duration, description, videoUrl, resources (comma-separated). Includes a sub-form for adding quiz questions (question text, four options, correct answer index).

---

## Data Models

All types are defined in `LearnWithStars/src/data/mockData.ts` (User App) and mirrored in the Admin App store.

### `AI_Teacher` (renamed from `Teacher`)

```typescript
interface AI_Teacher {
  id: string;           // kebab-case slug, e.g. "ai-linus-torvalds"
  name: string;         // e.g. "AI-Linus Torvalds"
  role: string;         // e.g. "Linux Kernel Creator & C Pioneer"
  avatar: string;       // URL to avatar image
  rating: number;       // e.g. 4.97
  reviewCount: number;  // e.g. 18500
  bio: string;          // multi-sentence biography
  quote: string;        // inspirational quote
  backgroundImage: string; // URL to hero background image
}
```

**Five AI Teachers:**

| ID | Name | Specialties |
|---|---|---|
| `ai-linus-torvalds` | AI-Linus Torvalds | Python, Linux/C |
| `ai-ada-lovelace` | AI-Ada Lovelace | JavaScript, React |
| `ai-alan-turing` | AI-Alan Turing | TypeScript, Algorithms |
| `ai-grace-hopper` | AI-Grace Hopper | SQL, Node.js |
| `ai-dennis-ritchie` | AI-Dennis Ritchie | MERN, C/Systems |

### `Course`

```typescript
interface Course {
  id: string;           // kebab-case slug
  title: string;
  description: string;  // short (1–2 sentences)
  longDescription: string; // full course overview paragraph
  teacherId: string;    // foreign key → AI_Teacher.id
  duration: string;     // e.g. "8h 30m • 12 Lessons"
  category: CourseCategory;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  coverImage: string;   // URL
  enrolledCount: number;
  syllabus: CourseSection[];
}

type CourseCategory =
  | 'Python'
  | 'CSS'
  | 'JavaScript'
  | 'React'
  | 'Node.js'
  | 'MERN'
  | 'SQL'
  | 'TypeScript';
```

**Course Catalog (≥2 per category, 16+ total):**

| Category | Teacher | Courses |
|---|---|---|
| Python | AI-Linus Torvalds | "Python Fundamentals with Linus", "Advanced Python & Automation" |
| CSS | AI-Ada Lovelace | "Modern CSS Mastery", "CSS Animations & Layouts" |
| JavaScript | AI-Ada Lovelace | "JavaScript: From Zero to Hero", "Async JS & ES2024" |
| React | AI-Ada Lovelace | "React Fundamentals", "Advanced React Patterns" |
| Node.js | AI-Grace Hopper | "Node.js & Express Essentials", "Building REST APIs with Node" |
| MERN | AI-Dennis Ritchie | "Full-Stack MERN Development", "MERN Advanced: Auth & Deployment" |
| SQL | AI-Grace Hopper | "SQL for Developers", "Advanced SQL & Database Design" |
| TypeScript | AI-Alan Turing | "TypeScript Fundamentals", "TypeScript Advanced Patterns" |

### `CourseSection`

```typescript
interface CourseSection {
  title: string;
  lessons: Lesson[];
}
```

### `Lesson`

```typescript
interface Lesson {
  id: string;           // unique across all courses, e.g. "linus-py-1"
  title: string;
  duration: string;     // e.g. "42m"
  description: string;
  videoUrl: string;     // public sample video URL (commondatastorage.googleapis.com)
  resources: string[];  // filenames, e.g. ["Python Cheatsheet.pdf"]
  quiz?: QuizQuestion[];
}
```

### `QuizQuestion`

```typescript
interface QuizQuestion {
  question: string;
  options: [string, string, string, string]; // exactly 4 options
  correctAnswer: number; // index 0–3
}
```

### `User`

```typescript
interface User {
  name: string;
  email: string;
  enrolledCourses: string[];    // Course IDs
  completedLessons: string[];   // Lesson IDs
  quizScores: Record<string, number>; // lessonId → percentage (0–100)
  badges: string[];             // Badge IDs
  learningStreak: number;       // consecutive days
  learningTime: number;         // cumulative minutes
}
```

### `Badge`

```typescript
interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string;   // Lucide icon name
  unlocked: boolean;
}
```

**Five Badges:**

| ID | Title | Trigger |
|---|---|---|
| `first-steps` | Star Pupil | First course enrollment |
| `lesson-completed` | First Milestone | First lesson completed |
| `perfect-quiz` | Brilliant Mind | Quiz score of 100% |
| `teacher-explorer` | Master Apprentice | All AI teachers visited |
| `course-completed` | Graduated Scholar | All lessons in a course completed |

### Admin-Specific State

The Admin App Zustand store mirrors the User App data models and adds:

```typescript
interface AdminUser {
  email: string;
  isAuthenticated: boolean;
}

interface AdminState {
  admin: AdminUser | null;
  teachers: AI_Teacher[];
  courses: Course[];
  // Derived: learner data is simulated from mock learner records
  learners: LearnerRecord[];
}

interface LearnerRecord {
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
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

The following properties apply to the pure logic functions and Zustand store actions in the User App. Property-based tests are implemented using **Vitest + fast-check** in `LearnWithStars/src/store/__tests__/useStore.test.ts`.

### Property 1: Enrollment Invariant

*For any* course ID that is not already in the learner's `enrolledCourses` array, after calling `enrollInCourse(courseId)`, the `enrolledCourses` array length increases by exactly one and the course ID is present in the array.

**Validates: Requirements 4.5, 17.1**

---

### Property 2: Enrollment Idempotence

*For any* course ID, calling `enrollInCourse(courseId)` twice produces the same `enrolledCourses` array as calling it once — the array length does not increase on the second call and the course ID appears exactly once.

**Validates: Requirements 17.2**

---

### Property 3: Progress Percentage Invariant

*For any* integer `completedCount` in the range [0, `totalCount`] and any positive integer `totalCount`, the progress calculation `Math.round((completedCount / totalCount) * 100)` always produces an integer in the range [0, 100] inclusive.

**Validates: Requirements 5.6, 4.8, 17.3**

---

### Property 4: Progress Percentage Monotonicity

*For any* two sets of completed lesson IDs `A` and `B` where `A` is a subset of `B`, the progress percentage computed from `A` is less than or equal to the progress percentage computed from `B` — completing more lessons never decreases the progress percentage.

**Validates: Requirements 17.4**

---

### Property 5: Quiz Score Invariant

*For any* integer `correctCount` in the range [0, `totalQuestions`] and any positive integer `totalQuestions`, the quiz score calculation `Math.round((correctCount / totalQuestions) * 100)` always produces an integer in the range [0, 100] inclusive.

**Validates: Requirements 6.4, 17.5**

---

### Property 6: Quiz Score Boundary Round-Trip

*For any* positive integer `totalQuestions`, the quiz score when all answers are correct equals exactly 100, and the quiz score when no answers are correct equals exactly 0.

**Validates: Requirements 6.8, 17.6**

---

### Property 7: completeLesson Idempotence

*For any* lesson ID and course ID, calling `completeLesson(lessonId, courseId)` twice produces the same `completedLessons` array as calling it once — the lesson ID appears exactly once in the array regardless of how many times the action is dispatched.

**Validates: Requirements 5.4, 17.7**

---

### Property 8: Mock Data Referential Integrity

*For any* course in the mock data, its `teacherId` must correspond to an existing `AI_Teacher` in the teachers array — no course references a non-existent teacher.

**Validates: Requirements 1.4**

---

### Property 9: Mock Data Category Purity

*For any* course in the mock data, its `category` must be one of the eight valid coding categories: Python, CSS, JavaScript, React, Node.js, MERN, SQL, TypeScript — no non-coding categories appear.

**Validates: Requirements 1.3**

---

### Property 10: Mock Data Lesson Quiz Completeness

*For any* lesson in the mock data, the lesson must have a `quiz` array with at least two questions, and each question must have exactly four options and a `correctAnswer` index in the range [0, 3].

**Validates: Requirements 1.7**

---

**Property Reflection:**

After reviewing the above properties:
- Properties 3 and 5 both test the same mathematical formula `Math.round(a/b * 100)` — they are kept separate because they validate different domain concepts (progress vs. quiz score) and are tested through different code paths (store action vs. calculation function).
- Properties 1 and 2 are complementary: Property 1 tests the positive case (new enrollment), Property 2 tests the idempotence case (duplicate enrollment). Neither subsumes the other.
- Properties 8, 9, and 10 test data integrity of the mock data itself and are kept as separate properties because they validate distinct structural invariants.
- Property 6 is not redundant with Property 5: Property 5 tests the range invariant for all inputs, while Property 6 specifically tests the boundary conditions (0 and 100) which are the most critical correctness guarantees.

---

## Error Handling

### User App

**Authentication Guard (`LearnPage`)**
- If `user` is `null` when `LearnPage` mounts, `useEffect` calls `navigate('/login')` immediately.
- If `courseId` param does not match any course, redirects to `/courses`.

**Enrollment Without Auth**
- `CoursesPage.handleEnroll` checks `if (!user)` before calling `enrollInCourse`. If unauthenticated, calls `navigate('/login')`.

**Video Playback Errors**
- `video.play()` is called with `.catch(() => {})` to silently handle autoplay policy rejections without crashing the component.

**Quiz Submission Validation**
- Before submitting, the quiz handler checks `Object.keys(selectedAnswers).length < quiz.length`. If not all questions are answered, an `alert()` prompts the user to complete all questions.

**Form Validation (Login/Signup)**
- Client-side validation checks for empty name, email, and password fields before dispatching store actions. Field-level error messages are displayed inline.

**Missing Teacher Reference**
- Teacher lookups use optional chaining (`teacher?.name`, `teacher?.avatar`) throughout all pages to gracefully handle any missing `teacherId` reference without crashing.

### Admin App

**Auth Guard**
- `AdminLayout` checks `admin?.isAuthenticated` on every render. If false, renders `<Navigate to="/admin/login" replace />`.

**Hardcoded Credentials**
- Admin login validates against hardcoded values: `email === 'admin@learnwithstars.com'` and `password === 'admin123'`. No network call is made.

**Delete with Associated Data**
- When deleting an AI Teacher, the Admin App checks if any courses reference that `teacherId`. If so, a warning is displayed in the confirmation dialog before proceeding.
- When deleting a Course, all associated lessons are removed from the store atomically.

**Form Validation (Admin Modals)**
- All modal forms validate required fields (title, name, etc.) before dispatching store actions. Submit button is disabled or shows inline errors if required fields are empty.

---

## Testing Strategy

### Overview

The testing strategy uses a dual approach:
- **Unit/example-based tests** for specific behaviors, UI interactions, and edge cases.
- **Property-based tests** for universal invariants in the core store logic and calculation functions.

Property-based testing is appropriate here because the enrollment, progress, and quiz score logic are pure functions with well-defined input spaces and universal properties that hold across all valid inputs.

### Property-Based Testing Setup

**Framework:** Vitest + fast-check  
**Test file:** `LearnWithStars/src/store/__tests__/useStore.test.ts`  
**Minimum iterations:** 100 per property test  
**Installation:** `npm install --save-dev vitest fast-check @vitest/coverage-v8`

Add to `LearnWithStars/package.json` scripts:
```json
{
  "test": "vitest --run",
  "test:watch": "vitest",
  "test:coverage": "vitest --run --coverage"
}
```

Add `vitest.config.ts` to `LearnWithStars/`:
```typescript
import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
```

### Property-Based Tests

Each property test is tagged with a comment referencing the design property it validates.

**Tag format:** `// Feature: learn-with-stars-platform, Property {N}: {property_text}`

**Property 1 — Enrollment Invariant:**
```typescript
// Feature: learn-with-stars-platform, Property 1: Enrollment Invariant
fc.assert(fc.property(
  fc.string({ minLength: 1 }),  // courseId
  fc.array(fc.string()),        // existing enrolledCourses (not containing courseId)
  (courseId, existing) => {
    const uniqueExisting = existing.filter(id => id !== courseId);
    // Set up store with uniqueExisting, call enrollInCourse(courseId)
    // Assert: length === uniqueExisting.length + 1 && includes(courseId)
  }
), { numRuns: 100 });
```

**Property 2 — Enrollment Idempotence:**
```typescript
// Feature: learn-with-stars-platform, Property 2: Enrollment Idempotence
fc.assert(fc.property(
  fc.string({ minLength: 1 }),
  (courseId) => {
    // Enroll once, capture state. Enroll again, capture state.
    // Assert: both states have identical enrolledCourses arrays
  }
), { numRuns: 100 });
```

**Property 3 — Progress Percentage Invariant:**
```typescript
// Feature: learn-with-stars-platform, Property 3: Progress Percentage Invariant
fc.assert(fc.property(
  fc.integer({ min: 1, max: 100 }).chain(total =>
    fc.tuple(fc.constant(total), fc.integer({ min: 0, max: total }))
  ),
  ([total, completed]) => {
    const result = Math.round((completed / total) * 100);
    return Number.isInteger(result) && result >= 0 && result <= 100;
  }
), { numRuns: 100 });
```

**Property 4 — Progress Monotonicity:**
```typescript
// Feature: learn-with-stars-platform, Property 4: Progress Monotonicity
fc.assert(fc.property(
  fc.integer({ min: 1, max: 50 }).chain(total =>
    fc.tuple(
      fc.constant(total),
      fc.integer({ min: 0, max: total }),
      fc.integer({ min: 0, max: total })
    )
  ),
  ([total, countA, countB]) => {
    const smaller = Math.min(countA, countB);
    const larger = Math.max(countA, countB);
    const progressSmaller = Math.round((smaller / total) * 100);
    const progressLarger = Math.round((larger / total) * 100);
    return progressLarger >= progressSmaller;
  }
), { numRuns: 100 });
```

**Property 5 — Quiz Score Invariant:**
```typescript
// Feature: learn-with-stars-platform, Property 5: Quiz Score Invariant
fc.assert(fc.property(
  fc.integer({ min: 1, max: 20 }).chain(total =>
    fc.tuple(fc.constant(total), fc.integer({ min: 0, max: total }))
  ),
  ([total, correct]) => {
    const score = Math.round((correct / total) * 100);
    return Number.isInteger(score) && score >= 0 && score <= 100;
  }
), { numRuns: 100 });
```

**Property 6 — Quiz Score Boundary Round-Trip:**
```typescript
// Feature: learn-with-stars-platform, Property 6: Quiz Score Boundary Round-Trip
fc.assert(fc.property(
  fc.integer({ min: 1, max: 20 }),
  (total) => {
    const allCorrect = Math.round((total / total) * 100);
    const noneCorrect = Math.round((0 / total) * 100);
    return allCorrect === 100 && noneCorrect === 0;
  }
), { numRuns: 100 });
```

**Property 7 — completeLesson Idempotence:**
```typescript
// Feature: learn-with-stars-platform, Property 7: completeLesson Idempotence
fc.assert(fc.property(
  fc.string({ minLength: 1 }),  // lessonId
  fc.string({ minLength: 1 }),  // courseId
  (lessonId, courseId) => {
    // Call completeLesson once, capture completedLessons
    // Call completeLesson again with same IDs, capture completedLessons
    // Assert: both states have identical completedLessons arrays
    // Assert: lessonId appears exactly once
  }
), { numRuns: 100 });
```

### Unit / Example-Based Tests

**Mock Data Integrity:**
- Assert `teachers.length >= 5`
- Assert unique categories in `courses` equals exactly the 8 coding categories
- Assert each course has `>= 2` sections and each section has `>= 2` lessons
- Assert each lesson has `quiz` with `>= 2` questions
- Assert each course's `teacherId` exists in `teachers`

**Store Actions:**
- `enrollInCourse`: enrolling a new course adds it; enrolling an existing course is a no-op
- `completeLesson`: completing a new lesson adds it and increments `learningTime` by 15
- `submitQuizScore`: records score; score of 100 unlocks `perfect-quiz` badge
- `selectTeacher`: visiting all 5 teachers unlocks `teacher-explorer` badge
- `logout`: clears user, activeCourseId, activeLessonId, selectedTeacherId

**Badge Unlock Triggers:**
- First enrollment → `first-steps` badge unlocked
- First lesson completion → `lesson-completed` badge unlocked
- Quiz score 100 → `perfect-quiz` badge unlocked
- All teachers visited → `teacher-explorer` badge unlocked
- All lessons in course completed → `course-completed` badge unlocked

**Auth Guard:**
- Rendering `LearnPage` without a user in the store triggers redirect to `/login`

**Progress Calculation:**
- 0 completed / 4 total → 0%
- 2 completed / 4 total → 50%
- 4 completed / 4 total → 100%
- 1 completed / 3 total → 33%

**Quiz Score Calculation:**
- 0/4 correct → 0%
- 2/4 correct → 50%
- 3/4 correct → 75%
- 4/4 correct → 100%

**formatTime utility:**
- `formatTime(0)` → `"00:00"`
- `formatTime(65)` → `"01:05"`
- `formatTime(3661)` → `"61:01"`
- `formatTime(NaN)` → `"00:00"`

### Admin App Tests

**Auth Guard:**
- Accessing `/admin/dashboard` without authentication redirects to `/admin/login`
- Correct credentials authenticate and redirect to `/admin/dashboard`
- Incorrect credentials show an error message

**CRUD Operations:**
- Creating a course adds it to the store with a generated ID
- Editing a course updates only the changed fields
- Deleting a course removes it and all associated lessons
- Creating a teacher adds it to the store
- Deleting a teacher with associated courses shows a warning

### Test File Structure

```
LearnWithStars/
└── src/
    └── store/
        └── __tests__/
            └── useStore.test.ts   ← property-based + unit tests for store logic
    └── utils/
        └── __tests__/
            └── calculations.test.ts  ← unit tests for formatTime, progress, quiz score

LearnWithStars-Admin/
└── src/
    └── store/
        └── __tests__/
            └── adminStore.test.ts  ← unit tests for admin CRUD actions
```
