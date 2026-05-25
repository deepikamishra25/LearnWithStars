# Implementation Plan: LearnWithStars Platform

## Overview

This plan builds the LearnWithStars platform in two phases. Phase 1 completes the User App (`LearnWithStars/`) by replacing non-coding mock data with AI tech celebrity teachers and 16 coding courses, finishing the LearnPage with a custom VideoPlayer, SyllabusSidebar, and QuizPanel, adding an auth guard, and wiring Framer Motion transitions. Phase 2 scaffolds the Admin App (`LearnWithStars-Admin/`) from scratch with auth, CRUD management pages, and analytics.

All code is TypeScript. Property-based tests use Vitest + fast-check.

---

## Tasks

- [ ] 1. Replace mock data with AI tech celebrity teachers and coding courses
  - [ ] 1.1 Rewrite `LearnWithStars/src/data/mockData.ts` with new types and AI teacher data
    - Rename `Teacher` interface to `AI_Teacher` and update the `id` field to use kebab-case slugs
    - Add `CourseCategory` union type: `'Python' | 'CSS' | 'JavaScript' | 'React' | 'Node.js' | 'MERN' | 'SQL' | 'TypeScript'`
    - Replace the five non-coding teachers with the five AI tech celebrities: `ai-linus-torvalds`, `ai-ada-lovelace`, `ai-alan-turing`, `ai-grace-hopper`, `ai-dennis-ritchie`
    - Each teacher must have: `id`, `name`, `role`, `avatar` (Unsplash URL), `rating`, `reviewCount`, `bio`, `quote`, `backgroundImage`
    - _Requirements: 1.2, 1.5_

  - [ ] 1.2 Write 16 coding courses (2 per category) in `mockData.ts`
    - Categories: Python (Linus), CSS (Ada), JavaScript (Ada), React (Ada), Node.js (Grace), MERN (Dennis), SQL (Grace), TypeScript (Alan)
    - Each course: `id`, `title`, `description`, `longDescription`, `teacherId`, `duration`, `category`, `level`, `coverImage`, `enrolledCount`, `syllabus`
    - Each course must have at least 2 `CourseSection` entries, each section at least 2 `Lesson` entries
    - Each lesson must have a `quiz` array with at least 2 `QuizQuestion` entries (4 options, `correctAnswer` index 0–3)
    - Use `commondatastorage.googleapis.com/gtv-videos-bucket/sample/` URLs for `videoUrl`
    - _Requirements: 1.1, 1.3, 1.4, 1.6, 1.7_

  - [ ] 1.3 Update `useStore.ts` to import from the updated `mockData.ts`
    - Change `Teacher` type import to `AI_Teacher` everywhere in `useStore.ts`
    - Update `defaultUser.enrolledCourses` to reference a valid coding course ID (e.g., `'python-fundamentals'`)
    - Update `defaultUser.badges` initial state to match the five badge IDs
    - _Requirements: 1.4_

  - [ ]* 1.4 Write property tests for mock data integrity
    - **Property 8: Mock Data Referential Integrity** — every `course.teacherId` exists in the `teachers` array
    - **Property 9: Mock Data Category Purity** — every `course.category` is one of the 8 valid coding categories
    - **Property 10: Mock Data Lesson Quiz Completeness** — every lesson has `quiz.length >= 2`, each question has exactly 4 options and `correctAnswer` in [0, 3]
    - File: `LearnWithStars/src/store/__tests__/useStore.test.ts`
    - _Requirements: 1.3, 1.4, 1.7_

- [ ] 2. Set up Vitest + fast-check testing infrastructure in the User App
  - [ ] 2.1 Install Vitest, fast-check, and jsdom in `LearnWithStars/`
    - Run `npm install --save-dev vitest fast-check @vitest/coverage-v8 jsdom @testing-library/react @testing-library/jest-dom` inside `LearnWithStars/`
    - Add test scripts to `LearnWithStars/package.json`: `"test": "vitest --run"`, `"test:watch": "vitest"`, `"test:coverage": "vitest --run --coverage"`
    - _Requirements: 17.1_

  - [ ] 2.2 Create `LearnWithStars/vitest.config.ts`
    - Configure `environment: 'jsdom'` and `globals: true`
    - _Requirements: 17.1_

  - [ ] 2.3 Create `LearnWithStars/src/utils/calculations.ts`
    - Export `calculateProgress(completedCount: number, totalCount: number): number` — returns `Math.round((completedCount / totalCount) * 100)`, returns 0 if `totalCount === 0`
    - Export `calculateQuizScore(correctCount: number, totalQuestions: number): number` — returns `Math.round((correctCount / totalQuestions) * 100)`, returns 0 if `totalQuestions === 0`
    - Export `formatTime(seconds: number): string` — returns `"MM:SS"` format, handles `NaN` as `"00:00"`
    - _Requirements: 5.6, 6.4_

  - [ ] 2.4 Create test file stubs
    - Create `LearnWithStars/src/store/__tests__/useStore.test.ts` with import scaffolding
    - Create `LearnWithStars/src/utils/__tests__/calculations.test.ts` with import scaffolding
    - _Requirements: 17.1_

- [ ] 3. Write property-based and unit tests for store logic and calculations
  - [ ] 3.1 Write property tests for enrollment logic in `useStore.test.ts`
    - **Property 1: Enrollment Invariant** — after `enrollInCourse(courseId)` on a non-enrolled course, `enrolledCourses.length` increases by 1 and `courseId` is present
    - **Property 2: Enrollment Idempotence** — calling `enrollInCourse(courseId)` twice yields the same `enrolledCourses` as calling it once
    - Use `fc.string({ minLength: 1 })` and `fc.array(fc.string())` as generators; `numRuns: 100`
    - Tag each test: `// Feature: learn-with-stars-platform, Property N: ...`
    - _Requirements: 4.5, 17.1, 17.2_

  - [ ]* 3.2 Write property tests for progress calculation in `calculations.test.ts`
    - **Property 3: Progress Percentage Invariant** — for any `completed` in [0, total] and `total > 0`, result is integer in [0, 100]
    - **Property 4: Progress Monotonicity** — for any two counts A ≤ B with same total, `progress(A) <= progress(B)`
    - _Requirements: 5.6, 17.3, 17.4_

  - [ ]* 3.3 Write property tests for quiz score calculation in `calculations.test.ts`
    - **Property 5: Quiz Score Invariant** — for any `correct` in [0, total] and `total > 0`, result is integer in [0, 100]
    - **Property 6: Quiz Score Boundary Round-Trip** — all correct → 100, none correct → 0
    - _Requirements: 6.4, 17.5, 17.6_

  - [ ]* 3.4 Write property test for `completeLesson` idempotence in `useStore.test.ts`
    - **Property 7: completeLesson Idempotence** — calling `completeLesson(lessonId, courseId)` twice yields the same `completedLessons` as calling it once; `lessonId` appears exactly once
    - _Requirements: 5.4, 17.7_

  - [ ]* 3.5 Write unit tests for `calculations.ts` in `calculations.test.ts`
    - `calculateProgress`: 0/4→0, 2/4→50, 4/4→100, 1/3→33, 0/0→0
    - `calculateQuizScore`: 0/4→0, 2/4→50, 3/4→75, 4/4→100
    - `formatTime`: 0→"00:00", 65→"01:05", 3661→"61:01", NaN→"00:00"
    - _Requirements: 5.6, 6.4_

  - [ ]* 3.6 Write unit tests for store actions in `useStore.test.ts`
    - `enrollInCourse`: new course adds it; duplicate is no-op; unlocks `first-steps` badge
    - `completeLesson`: new lesson adds it and increments `learningTime` by 15; duplicate is no-op; unlocks `lesson-completed` badge; completing all lessons in a course unlocks `course-completed` badge
    - `submitQuizScore`: records score; score of 100 unlocks `perfect-quiz` badge
    - `selectTeacher`: visiting all 5 teachers unlocks `teacher-explorer` badge
    - `logout`: clears `user`, `activeCourseId`, `activeLessonId`, `selectedTeacherId`
    - _Requirements: 4.5, 5.4, 6.6, 6.8, 7.2, 7.3, 7.4, 7.5, 7.6_

- [ ] 4. Checkpoint — Ensure all User App tests pass
  - Run `npm test` inside `LearnWithStars/` and confirm all tests pass. Ask the user if any questions arise.

- [ ] 5. Complete the LearnPage with VideoPlayer, SyllabusSidebar, and QuizPanel
  - [ ] 5.1 Add auth guard to `LearnPage`
    - In `LearnWithStars/src/pages/LearnPage.tsx`, add a `useEffect` that calls `navigate('/login')` if `user` is `null`
    - If `courseId` param does not match any course in the store, redirect to `/courses`
    - _Requirements: 3.6_

  - [ ] 5.2 Build the `VideoPlayer` component inside `LearnPage`
    - Use a native `<video>` element with a `ref`
    - Implement play/pause toggle button
    - Implement seek timeline slider (range input 0–100, synced to `currentTime / duration * 100`)
    - Display current time and total duration in MM:SS format using `formatTime` from `calculations.ts`
    - Implement volume slider (range input 0–1)
    - Implement playback speed selector: 0.5×, 1×, 1.5×, 2× (sets `video.playbackRate`)
    - Add Cinema Mode toggle: when active, expand video to full-width and hide `SyllabusSidebar`
    - Add "AI Voice" badge overlay on the video player
    - Display the active lesson's AI teacher name, avatar, and role alongside the player
    - Call `video.play()` with `.catch(() => {})` to handle autoplay policy silently
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6_

  - [ ] 5.3 Build the `SyllabusSidebar` component inside `LearnPage`
    - List all course sections and their lessons
    - Completed lessons (in `user.completedLessons`) show a green checkmark icon
    - Active lesson is highlighted in orange
    - Clicking a lesson calls `setActiveLesson` and updates the video source
    - Hidden when Cinema Mode is active
    - _Requirements: 5.2, 5.3_

  - [ ] 5.4 Build the `QuizPanel` component inside `LearnPage`
    - Render as a "Quiz" tab in the lesson content panel (only when `lesson.quiz` exists)
    - Render each question with four option buttons; track selected answer per question index in local state
    - On "Submit Quiz": validate all questions answered (show `alert` if not); calculate score using `calculateQuizScore`; call `submitQuizScore(lessonId, score)` on the store; highlight correct answers green and incorrect-selected answers red
    - On "Retake Quiz": reset all selected answers and submitted state
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7_

  - [ ] 5.5 Wire "Complete Lesson" button in `LearnPage`
    - Add a "Complete Lesson" button below the video player
    - On click, call `completeLesson(activeLessonId, courseId)` from the store
    - When all lessons in the course are completed, display a congratulations message
    - _Requirements: 5.4, 5.5, 5.7_

- [ ] 6. Update CoursesPage, DashboardPage, and SelectTeacherPage for new data
  - [ ] 6.1 Update `CoursesPage` for coding categories and enrollment flow
    - Replace hardcoded category filters with the 8 coding categories plus "All"
    - Display each course card with: title, cover image, category, level, duration, teacher name and avatar
    - Show "Resume" button instead of "Enroll" for already-enrolled courses
    - Display progress percentage on enrolled course cards
    - On "Enroll" click: if not authenticated, redirect to `/login`; otherwise call `enrollInCourse`
    - Implement real-time text search filtering by title and description
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8_

  - [ ] 6.2 Update `DashboardPage` for authenticated and public states
    - When `user` is `null`: show public landing with hero section, platform feature highlights, AI teacher previews, and featured course cards
    - When `user` is authenticated: show personalized dashboard with learner name, streak, learning time, and badge count
    - Display enrolled courses with progress percentage and "Resume"/"Start" buttons
    - Display recommended courses (not yet enrolled)
    - "Resume"/"Start" navigates to `/learn/:courseId`
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

  - [ ] 6.3 Update `SelectTeacherPage` for AI tech celebrities
    - Display all 5 AI teachers with avatar, name, role, and star rating
    - Show course count per teacher
    - On teacher card click: show full profile (name, role, avatar, background image, bio, quote, rating, review count); call `selectTeacher(teacherId)` on the store
    - "View Courses" button navigates to `/courses` filtered to that teacher's courses
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

  - [ ] 6.4 Update `ProfilePage` with stats, badges, and reset
    - Display learner name, email, streak, learning time, and total completed lessons count
    - Display all badges with icon, title, description; locked badges visually dimmed
    - Display enrolled courses with progress percentage
    - "Reset Progress" button with confirmation dialog; on confirm, call `resetProgress()` on the store
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

- [ ] 7. Add Framer Motion page transitions to the User App
  - [ ] 7.1 Wrap page components with Framer Motion `motion.div`
    - Add `AnimatePresence` in `App.tsx` around `<Routes>` with `mode="wait"`
    - Add a `motion.div` wrapper with `initial`, `animate`, and `exit` variants to each page component: `DashboardPage`, `CoursesPage`, `LearnPage`, `SelectTeacherPage`, `ProfilePage`, `LoginPage`, `SignupPage`
    - Use a consistent fade + slight vertical slide variant (e.g., `opacity: 0, y: 10` → `opacity: 1, y: 0`)
    - _Requirements: 16.7_

- [ ] 8. Checkpoint — User App feature complete
  - Run `npm test` inside `LearnWithStars/` and confirm all tests pass. Visually verify the app runs on port 5173. Ask the user if any questions arise.

- [ ] 9. Scaffold the Admin App (`LearnWithStars-Admin/`)
  - [ ] 9.1 Create the Admin App Vite project
    - Run `npm create vite@latest LearnWithStars-Admin -- --template react-ts` at the workspace root
    - Install dependencies: `npm install react-router-dom zustand lucide-react tailwindcss @tailwindcss/postcss postcss autoprefixer`
    - Install dev dependencies: `npm install --save-dev vitest @vitest/coverage-v8 jsdom @testing-library/react @testing-library/jest-dom fast-check`
    - Configure Tailwind CSS v4 (create `postcss.config.js`, add `@import "tailwindcss"` to `index.css`)
    - Set `server.port` to `5174` in `vite.config.ts`
    - _Requirements: 11.1, 11.2, 11.3, 11.4_

  - [ ] 9.2 Copy shared type definitions into the Admin App
    - Create `LearnWithStars-Admin/src/data/types.ts` with `AI_Teacher`, `Course`, `CourseSection`, `Lesson`, `QuizQuestion`, `CourseCategory`, `Badge`, `LearnerRecord` interfaces (mirrored from User App design)
    - Create `LearnWithStars-Admin/src/data/mockData.ts` importing the same 5 teachers and 16 courses (can import from a shared location or duplicate the data)
    - _Requirements: 11.1, 12.1, 13.1_

  - [ ] 9.3 Create the Admin Zustand store at `LearnWithStars-Admin/src/store/adminStore.ts`
    - Define `AdminState` with: `admin: { email: string; isAuthenticated: boolean } | null`, `teachers: AI_Teacher[]`, `courses: Course[]`, `learners: LearnerRecord[]`
    - Implement `login(email, password)`: validate against hardcoded `admin@learnwithstars.com` / `admin123`; set `admin.isAuthenticated = true` on success
    - Implement `logout()`: set `admin` to `null`
    - Implement `addCourse`, `updateCourse`, `deleteCourse` actions
    - Implement `addTeacher`, `updateTeacher`, `deleteTeacher` actions
    - Implement `resetLearnerProgress(learnerId)` action
    - Persist to localStorage with key `learn-with-stars-admin-storage`
    - Seed `teachers` and `courses` from `mockData.ts`; seed `learners` with 5–10 simulated learner records
    - _Requirements: 11.4, 11.5, 12.3, 12.5, 12.8, 13.3, 13.5, 14.4_

- [ ] 10. Build Admin App layout and authentication
  - [ ] 10.1 Create `AdminLayout` component at `LearnWithStars-Admin/src/layouts/AdminLayout.tsx`
    - Render `AdminSidebar` on the left and `<Outlet />` for page content on the right
    - Auth guard: if `admin?.isAuthenticated` is false, render `<Navigate to="/admin/login" replace />`
    - Background: `#0D0E1A`
    - _Requirements: 11.6_

  - [ ] 10.2 Create `AdminSidebar` component at `LearnWithStars-Admin/src/components/AdminSidebar.tsx`
    - Navigation links: Dashboard, Courses, Celebrities, Lessons, and a Logout button
    - Active item highlighted with accent color using `useLocation` from React Router
    - Logout button calls `logout()` from the admin store and navigates to `/admin/login`
    - Same dark navy design language as User App sidebar
    - _Requirements: 11.3, 16.4, 16.6_

  - [ ] 10.3 Create `AdminLoginPage` at `LearnWithStars-Admin/src/pages/AdminLoginPage.tsx`
    - Form with email and password fields
    - On submit: call `login(email, password)` from the admin store; if successful, navigate to `/admin/dashboard`; if failed, display an inline error message
    - Hardcoded credentials: `admin@learnwithstars.com` / `admin123`
    - _Requirements: 11.5_

  - [ ] 10.4 Set up React Router in `LearnWithStars-Admin/src/App.tsx`
    - Routes: `/admin/login` → `AdminLoginPage` (public); all other `/admin/*` routes wrapped in `AdminLayout`
    - `/admin/dashboard` → `AdminDashboardPage`, `/admin/courses` → `AdminCoursesPage`, `/admin/celebrities` → `AdminCelebritiesPage`, `/admin/lessons` → `AdminLessonsPage`
    - Redirect `/` to `/admin/login`
    - _Requirements: 11.3, 11.6_

- [ ] 11. Build Admin App management pages
  - [ ] 11.1 Create `AdminDashboardPage` at `LearnWithStars-Admin/src/pages/AdminDashboardPage.tsx`
    - Display stat cards: total learners, total enrollments, total completed lessons, total badges awarded
    - Display per-course enrollment count and average completion percentage in a table
    - Display top 5 most-enrolled courses
    - Display top 5 most-completed lessons
    - Derive all values from the admin store's `courses` and `learners` arrays
    - _Requirements: 15.1, 15.2, 15.3, 15.4_

  - [ ] 11.2 Create `CourseModal` at `LearnWithStars-Admin/src/components/CourseModal.tsx`
    - Modal form with fields: title, description, longDescription, category (dropdown of 8 categories), level (dropdown), coverImage URL, teacherId (dropdown of teacher names)
    - Validate required fields before enabling submit
    - Accepts `course?: Course` prop for edit mode (pre-populates fields)
    - On submit: calls `addCourse` or `updateCourse` from the store; closes modal
    - _Requirements: 12.2, 12.3, 12.4_

  - [ ] 11.3 Create `AdminCoursesPage` at `LearnWithStars-Admin/src/pages/AdminCoursesPage.tsx`
    - Table listing all courses: title, category, level, teacher name, enrolled count
    - "Add Course" button opens `CourseModal` in create mode
    - Edit icon per row opens `CourseModal` in edit mode pre-populated with that course's data
    - Delete icon per row shows a confirmation dialog; on confirm, calls `deleteCourse`
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5_

  - [ ] 11.4 Create `CelebrityModal` at `LearnWithStars-Admin/src/components/CelebrityModal.tsx`
    - Modal form with fields: name, role, avatar URL, backgroundImage URL, bio, quote, rating
    - Validate required fields before enabling submit
    - Accepts `teacher?: AI_Teacher` prop for edit mode
    - On submit: calls `addTeacher` or `updateTeacher` from the store; closes modal
    - _Requirements: 13.2, 13.3, 13.4_

  - [ ] 11.5 Create `AdminCelebritiesPage` at `LearnWithStars-Admin/src/pages/AdminCelebritiesPage.tsx`
    - Table listing all AI teachers: name, role, avatar thumbnail, rating
    - "Add Celebrity" button opens `CelebrityModal` in create mode
    - Edit icon per row opens `CelebrityModal` in edit mode
    - Delete icon per row shows a confirmation dialog; if teacher has associated courses, display a warning before proceeding; on confirm, calls `deleteTeacher`
    - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.5_

  - [ ] 11.6 Create `LessonModal` at `LearnWithStars-Admin/src/components/LessonModal.tsx`
    - Modal form with fields: title, duration, description, videoUrl, resources (comma-separated textarea)
    - Sub-form for adding quiz questions: question text, four option inputs, correct answer index (radio or dropdown)
    - "Add Question" button appends a new question sub-form
    - Validate required fields before enabling submit
    - On submit: calls `addLesson` (or `updateLesson`) action on the store; closes modal
    - _Requirements: 12.7, 12.8, 12.9_

  - [ ] 11.7 Create `AdminLessonsPage` at `LearnWithStars-Admin/src/pages/AdminLessonsPage.tsx`
    - Course selector dropdown at the top to choose which course's lessons to manage
    - Display sections and lessons for the selected course in a tree/accordion view
    - "Add Lesson" button per section opens `LessonModal` in create mode
    - Edit icon per lesson opens `LessonModal` in edit mode
    - Delete icon per lesson shows a confirmation dialog; on confirm, removes the lesson from the section
    - _Requirements: 12.6, 12.7, 12.8, 12.9_

- [ ] 12. Build Admin App user management page
  - [ ] 12.1 Create `AdminUsersPage` at `LearnWithStars-Admin/src/pages/AdminUsersPage.tsx`
    - Table listing all learners: name, email, enrolled course count, completed lesson count, badge count
    - Real-time search input filtering by name or email
    - Clicking a learner row expands or navigates to a detail view showing: name, email, enrolled courses, completed lessons, quiz scores, badges, streak, learning time
    - "Reset Progress" button in the detail view calls `resetLearnerProgress(learnerId)` from the store
    - _Requirements: 14.1, 14.2, 14.3, 14.4_

  - [ ] 12.2 Add Users route to Admin App router and sidebar
    - Add `/admin/users` route in `App.tsx` pointing to `AdminUsersPage`
    - Add "Users" link to `AdminSidebar` between Celebrities and Lessons
    - _Requirements: 14.1, 16.4_

- [ ] 13. Write Admin App tests
  - [ ] 13.1 Create `LearnWithStars-Admin/vitest.config.ts`
    - Configure `environment: 'jsdom'` and `globals: true`
    - Add test scripts to `LearnWithStars-Admin/package.json`: `"test": "vitest --run"`, `"test:watch": "vitest"`
    - _Requirements: 11.1_

  - [ ]* 13.2 Write unit tests for admin store in `LearnWithStars-Admin/src/store/__tests__/adminStore.test.ts`
    - Auth: correct credentials set `isAuthenticated: true`; incorrect credentials leave `isAuthenticated: false`
    - `addCourse`: adds course to `courses` array with a generated ID
    - `updateCourse`: updates only the changed fields; other fields remain unchanged
    - `deleteCourse`: removes the course and all its associated lessons from the store
    - `addTeacher`: adds teacher to `teachers` array
    - `deleteTeacher`: removes teacher; if teacher has associated courses, a warning flag is set
    - `resetLearnerProgress`: resets the target learner's `completedLessons`, `quizScores`, `badges`, `learningStreak`, `learningTime` to defaults
    - _Requirements: 11.5, 12.3, 12.4, 12.5, 13.3, 13.5, 14.4_

- [ ] 14. Final checkpoint — Ensure all tests pass across both apps
  - Run `npm test` inside `LearnWithStars/` and `npm test` inside `LearnWithStars-Admin/`. Confirm all tests pass. Ask the user if any questions arise.

---

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Checkpoints (tasks 4, 8, 14) ensure incremental validation
- Property tests (Properties 1–10) validate universal correctness invariants
- Unit tests validate specific examples and edge cases
- The Admin App is built from scratch — task 9.1 must be completed before any other Admin App tasks
- The User App prototype already has routing, Zustand store, and page stubs — tasks build on existing code rather than replacing it wholesale
