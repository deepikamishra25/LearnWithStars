# Requirements Document

## Introduction

LearnWithStars is a coding education platform that delivers immersive, AI-generated celebrity-teacher experiences for learners studying Python, CSS, JavaScript, React, Node.js, MERN, SQL, and TypeScript. The platform is split into two completely separate applications:

1. **User App** — the learner-facing application where students browse, enroll in, and complete coding courses taught by simulated AI celebrity instructors (e.g., AI-Linus Torvalds, AI-Ada Lovelace, AI-Alan Turing, AI-Grace Hopper). It is built on the existing React/TypeScript/Vite/Tailwind/Zustand prototype at `LearnWithStars/`.

2. **Admin App** — a separate Vite/React application for platform administrators to manage courses, lessons, teachers, users, and view analytics. It lives at `LearnWithStars-Admin/`.

Both apps share a consistent dark-themed design language (dark navy backgrounds, orange/pink/green accent colors) and are independently deployable.

---

## Glossary

- **User_App**: The learner-facing React/TypeScript/Vite application at `LearnWithStars/`.
- **Admin_App**: The administrator-facing React/TypeScript/Vite application at `LearnWithStars-Admin/`.
- **Learner**: An authenticated user of the User_App who browses, enrolls in, and completes courses.
- **Admin**: An authenticated user of the Admin_App who manages platform content and users.
- **AI_Teacher**: A simulated AI-generated celebrity coding instructor (e.g., AI-Linus Torvalds, AI-Ada Lovelace, AI-Alan Turing, AI-Grace Hopper, AI-Dennis Ritchie) with a name, avatar, role, bio, quote, rating, and background image.
- **Course**: A structured coding course with a title, description, category (one of: Python, CSS, JavaScript, React, Node.js, MERN, SQL, TypeScript), difficulty level, cover image, enrolled count, and a syllabus of sections and lessons.
- **Lesson**: A single learning unit within a Course section, containing a title, duration, description, a simulated video URL, downloadable resources, and an optional quiz.
- **Quiz**: A set of multiple-choice questions attached to a Lesson, each with a question, four options, and a correct answer index.
- **Enrollment**: The association between a Learner and a Course, indicating the Learner has access to that Course's lessons.
- **Progress**: The set of Lesson IDs a Learner has marked as completed within an enrolled Course.
- **Badge**: A gamification reward unlocked by a Learner upon meeting a defined achievement condition.
- **Streak**: The count of consecutive days a Learner has completed at least one lesson.
- **Learning_Time**: The cumulative minutes a Learner has spent completing lessons.
- **Quiz_Score**: The percentage of correct answers a Learner achieved on a specific Lesson's quiz.
- **Mock_Data**: In-memory seed data used in place of a live backend API, covering AI_Teachers and Courses for all eight coding subjects.
- **Zustand_Store**: The client-side state management layer used by both apps, persisted to localStorage.
- **Design_Language**: The shared visual system: dark navy backgrounds (`#0D0E1A`, `#12132A`, `#181930`), orange (`#FF7A00`), pink (`#FF4B91`), green (`#00E5A3`), blue (`#4B8BF5`), and yellow (`#FFD600`) accents.

---

## Requirements

### Requirement 1: Replace Mock Data with Coding Subjects and AI Celebrity Teachers

**User Story:** As a Learner, I want to see coding courses taught by AI-generated celebrity tech figures, so that I can learn programming in an engaging and inspiring way.

#### Acceptance Criteria

1. THE Mock_Data SHALL contain exactly eight Course categories: Python, CSS, JavaScript, React, Node.js, MERN, SQL, and TypeScript.
2. THE Mock_Data SHALL contain at least five AI_Teachers, each representing a distinct simulated tech celebrity (e.g., AI-Linus Torvalds for Linux/C, AI-Ada Lovelace for Python, AI-Alan Turing for algorithms, AI-Grace Hopper for SQL/TypeScript, AI-Dennis Ritchie for Node.js/MERN).
3. WHEN Mock_Data is loaded, THE User_App SHALL display no non-coding subjects (culinary, chess, acting, science, or sports categories SHALL NOT appear).
4. THE Mock_Data SHALL assign each Course to exactly one AI_Teacher via a `teacherId` foreign key.
5. WHEN Mock_Data is loaded, THE User_App SHALL display each AI_Teacher with a name, role, avatar URL, rating, review count, bio, quote, and background image.
6. THE Mock_Data SHALL include at least two Courses per coding category, each with a syllabus containing at least two sections and at least two Lessons per section.
7. EACH Lesson in Mock_Data SHALL include at least one Quiz with a minimum of two multiple-choice questions relevant to the coding subject.

---

### Requirement 2: Simulated AI Voice and Video Lesson Experience

**User Story:** As a Learner, I want each lesson to feel like a real video class with the AI celebrity teacher, so that I stay engaged and motivated while learning to code.

#### Acceptance Criteria

1. WHEN a Learner opens a Lesson, THE User_App SHALL display a video player that plays the lesson's `videoUrl`.
2. THE User_App SHALL display the AI_Teacher's name, avatar, and role alongside the video player for the active Lesson.
3. THE User_App SHALL provide playback controls: play/pause, a seek timeline slider, volume control, and playback speed selection (0.5×, 1×, 1.5×, 2×).
4. WHERE Cinema Mode is enabled by the Learner, THE User_App SHALL expand the video player to full-width and hide the syllabus sidebar.
5. WHEN a Lesson video is playing, THE User_App SHALL display the current playback time and total duration in MM:SS format.
6. THE User_App SHALL display a simulated "AI Voice" indicator badge on the video player to communicate the AI-generated nature of the instructor's voice.

---

### Requirement 3: Learner Authentication

**User Story:** As a Learner, I want to sign up and log in to the platform, so that my progress and enrollments are saved across sessions.

#### Acceptance Criteria

1. THE User_App SHALL provide a Sign Up page that accepts a full name, email address, and password.
2. WHEN a Learner submits valid Sign Up credentials, THE User_App SHALL create a new Learner account and redirect to the Dashboard.
3. THE User_App SHALL provide a Login page that accepts an email address and password.
4. WHEN a Learner submits valid Login credentials, THE User_App SHALL authenticate the Learner and redirect to the Dashboard.
5. WHEN a Learner submits an empty name, email, or password on Sign Up, THE User_App SHALL display a field-level validation error message.
6. WHEN a Learner is not authenticated and attempts to access the Learn page, THE User_App SHALL redirect the Learner to the Login page.
7. WHEN a Learner clicks Logout, THE User_App SHALL clear the Learner's session and redirect to the Dashboard landing page.
8. THE Zustand_Store SHALL persist the authenticated Learner's session to localStorage so that the session survives a page refresh.

---

### Requirement 4: Course Browsing and Enrollment

**User Story:** As a Learner, I want to browse coding courses by subject and enroll in them, so that I can start learning the technologies I care about.

#### Acceptance Criteria

1. THE User_App SHALL display a Courses page listing all available Courses with their title, cover image, category, level, duration, and AI_Teacher name and avatar.
2. THE User_App SHALL provide category filter chips on the Courses page for each of the eight coding subjects plus an "All" option.
3. WHEN a Learner selects a category filter chip, THE User_App SHALL display only Courses matching that category.
4. THE User_App SHALL provide a text search input on the Courses page that filters Courses by title and description in real time.
5. WHEN a Learner clicks Enroll on a Course and is authenticated, THE Zustand_Store SHALL add the Course ID to the Learner's `enrolledCourses` array.
6. WHEN a Learner clicks Enroll on a Course and is not authenticated, THE User_App SHALL redirect the Learner to the Login page.
7. WHEN a Course is already enrolled, THE User_App SHALL display a "Resume" button instead of an "Enroll" button on that Course card.
8. THE User_App SHALL display the Learner's progress percentage on each enrolled Course card on the Courses page.

---

### Requirement 5: Lesson Learning and Progress Tracking

**User Story:** As a Learner, I want to work through lessons in order and track my completion, so that I can see how far I've progressed in a course.

#### Acceptance Criteria

1. WHEN a Learner navigates to the Learn page for an enrolled Course, THE User_App SHALL display the first incomplete Lesson by default.
2. THE User_App SHALL display a syllabus sidebar listing all sections and lessons, with visual indicators for completed and in-progress lessons.
3. WHEN a Learner clicks a Lesson in the syllabus sidebar, THE User_App SHALL load that Lesson's video and content in the main panel.
4. WHEN a Learner clicks "Complete Lesson", THE Zustand_Store SHALL add the Lesson ID to the Learner's `completedLessons` array.
5. WHEN a Learner completes a Lesson, THE Zustand_Store SHALL increment the Learner's `learningTime` by 15 minutes.
6. THE User_App SHALL calculate and display a progress percentage for each enrolled Course as `(completedLessons in course / total lessons in course) × 100`, rounded to the nearest integer.
7. WHEN all Lessons in a Course are completed, THE User_App SHALL display a course completion congratulations message.
8. THE User_App SHALL display the Learner's current Streak, Learning_Time, and Badge count on the Dashboard.

---

### Requirement 6: Quiz System

**User Story:** As a Learner, I want to take quizzes after each lesson, so that I can test my understanding of the coding concepts taught.

#### Acceptance Criteria

1. WHEN a Lesson has a Quiz, THE User_App SHALL display a "Quiz" tab in the lesson content panel.
2. WHEN a Learner selects an answer option, THE User_App SHALL visually highlight the selected option.
3. WHEN a Learner clicks "Submit Quiz" without answering all questions, THE User_App SHALL display an alert prompting the Learner to answer all questions.
4. WHEN a Learner submits a Quiz, THE User_App SHALL calculate the Quiz_Score as `(correct answers / total questions) × 100`, rounded to the nearest integer.
5. WHEN a Quiz is submitted, THE User_App SHALL visually distinguish correct answers (green highlight) from incorrect selected answers (red highlight).
6. WHEN a Quiz is submitted, THE Zustand_Store SHALL record the Quiz_Score for the Lesson ID in the Learner's `quizScores` map.
7. WHEN a Learner clicks "Retake Quiz", THE User_App SHALL reset all selected answers and the submitted state, allowing the Learner to attempt the Quiz again.
8. WHEN a Learner achieves a Quiz_Score of 100, THE Zustand_Store SHALL unlock the "Brilliant Mind" Badge for the Learner.

---

### Requirement 7: Badge and Gamification System

**User Story:** As a Learner, I want to earn badges for my achievements, so that I feel rewarded and motivated to keep learning.

#### Acceptance Criteria

1. THE Zustand_Store SHALL maintain a set of Badges, each with an ID, title, description, icon name, and unlocked status.
2. WHEN a Learner enrolls in their first Course, THE Zustand_Store SHALL unlock the "Star Pupil" Badge.
3. WHEN a Learner completes their first Lesson, THE Zustand_Store SHALL unlock the "First Milestone" Badge.
4. WHEN a Learner achieves a Quiz_Score of 100 on any Lesson, THE Zustand_Store SHALL unlock the "Brilliant Mind" Badge.
5. WHEN a Learner views all available AI_Teachers on the Select Teacher page, THE Zustand_Store SHALL unlock the "Master Apprentice" Badge.
6. WHEN a Learner completes all Lessons in a Course, THE Zustand_Store SHALL unlock the "Graduated Scholar" Badge.
7. THE User_App SHALL display all Badges on the Learner's Profile page, with locked badges visually dimmed and unlocked badges fully visible.
8. THE User_App SHALL display the count of unlocked Badges on the Dashboard stats panel.

---

### Requirement 8: AI Teacher Selection Page

**User Story:** As a Learner, I want to browse AI celebrity teachers and view their profiles, so that I can choose instructors whose style and expertise match my learning goals.

#### Acceptance Criteria

1. THE User_App SHALL display a Select Teacher page listing all AI_Teachers with their avatar, name, role, and star rating.
2. WHEN a Learner clicks an AI_Teacher card, THE User_App SHALL display that teacher's full profile: name, role, avatar, background image, bio, quote, rating, and review count.
3. THE User_App SHALL display the number of Courses available for each AI_Teacher on their card.
4. WHEN a Learner clicks "View Courses" on an AI_Teacher's profile, THE User_App SHALL navigate to the Courses page filtered to that teacher's courses.
5. WHEN a Learner views an AI_Teacher's profile, THE Zustand_Store SHALL record that teacher ID in the Learner's `visitedTeachers` array.

---

### Requirement 9: Learner Dashboard

**User Story:** As a Learner, I want a personalized dashboard showing my progress and recommendations, so that I can quickly resume learning and discover new courses.

#### Acceptance Criteria

1. WHEN a Learner is not authenticated, THE User_App SHALL display a public landing page with a hero section, platform feature highlights, AI_Teacher previews, and featured Course cards.
2. WHEN a Learner is authenticated, THE User_App SHALL display a personalized dashboard with the Learner's name, Streak, Learning_Time, and Badge count.
3. THE User_App SHALL display all enrolled Courses with their progress percentage and a "Resume" or "Start" button on the authenticated Dashboard.
4. THE User_App SHALL display recommended Courses (not yet enrolled) on the authenticated Dashboard.
5. WHEN a Learner clicks "Resume" or "Start" on a Dashboard Course card, THE User_App SHALL navigate to the Learn page for that Course.

---

### Requirement 10: Learner Profile Page

**User Story:** As a Learner, I want to view my profile with all my stats and badges, so that I can track my overall learning journey.

#### Acceptance Criteria

1. THE User_App SHALL display a Profile page showing the Learner's name, email, Streak, Learning_Time, and total completed lessons count.
2. THE User_App SHALL display all Badges on the Profile page, with each Badge showing its icon, title, and description.
3. THE User_App SHALL display a list of enrolled Courses with their progress percentage on the Profile page.
4. THE User_App SHALL provide a "Reset Progress" action on the Profile page that resets the Learner's `completedLessons`, `quizScores`, `badges`, `learningStreak`, and `learningTime` to their initial values.
5. WHEN a Learner confirms the Reset Progress action, THE Zustand_Store SHALL restore the Learner's progress fields to their default values.

---

### Requirement 11: Admin App — Separate Application

**User Story:** As an Admin, I want a completely separate application to manage the platform, so that learner-facing and admin-facing concerns are fully isolated.

#### Acceptance Criteria

1. THE Admin_App SHALL be a separate Vite/React/TypeScript application located at `LearnWithStars-Admin/`, independent of the User_App.
2. THE Admin_App SHALL use the same Design_Language (dark navy backgrounds, orange/pink/green/blue accent colors, Tailwind CSS) as the User_App for visual consistency.
3. THE Admin_App SHALL use React Router for navigation between admin sections.
4. THE Admin_App SHALL use Zustand for state management with localStorage persistence.
5. THE Admin_App SHALL provide a login page that accepts admin credentials and grants access to the admin dashboard.
6. WHEN an unauthenticated user accesses any Admin_App route other than `/login`, THE Admin_App SHALL redirect to the Admin_App login page.

---

### Requirement 12: Admin App — Course and Lesson Management

**User Story:** As an Admin, I want to create, edit, and delete courses and lessons, so that I can keep the platform content up to date.

#### Acceptance Criteria

1. THE Admin_App SHALL display a Courses management page listing all Courses with their title, category, level, teacher, and enrolled count.
2. THE Admin_App SHALL provide a form to create a new Course with fields for title, description, long description, category, level, cover image URL, and teacher assignment.
3. WHEN an Admin submits a valid new Course form, THE Admin_App Zustand_Store SHALL add the new Course to the courses list.
4. THE Admin_App SHALL provide an edit form pre-populated with an existing Course's data, allowing the Admin to update any field.
5. WHEN an Admin confirms deletion of a Course, THE Admin_App Zustand_Store SHALL remove the Course and all its associated Lessons from the data store.
6. THE Admin_App SHALL provide a Lesson management view within each Course, listing all sections and lessons.
7. THE Admin_App SHALL provide a form to add a new Lesson to a Course section with fields for title, duration, description, video URL, and resources.
8. WHEN an Admin submits a valid new Lesson form, THE Admin_App Zustand_Store SHALL add the Lesson to the specified Course section.
9. THE Admin_App SHALL provide the ability to add Quiz questions to a Lesson, with fields for question text, four answer options, and the correct answer index.

---

### Requirement 13: Admin App — AI Teacher Management

**User Story:** As an Admin, I want to manage AI celebrity teacher profiles, so that I can add new teachers and update existing ones as the platform grows.

#### Acceptance Criteria

1. THE Admin_App SHALL display a Teachers management page listing all AI_Teachers with their name, role, avatar, and rating.
2. THE Admin_App SHALL provide a form to create a new AI_Teacher with fields for name, role, avatar URL, background image URL, bio, quote, and rating.
3. WHEN an Admin submits a valid new AI_Teacher form, THE Admin_App Zustand_Store SHALL add the new AI_Teacher to the teachers list.
4. THE Admin_App SHALL provide an edit form pre-populated with an existing AI_Teacher's data.
5. WHEN an Admin confirms deletion of an AI_Teacher, THE Admin_App Zustand_Store SHALL remove the AI_Teacher and display a warning if the teacher has associated Courses.

---

### Requirement 14: Admin App — User Management

**User Story:** As an Admin, I want to view and manage learner accounts, so that I can monitor platform usage and assist users.

#### Acceptance Criteria

1. THE Admin_App SHALL display a Users management page listing all Learner accounts with their name, email, enrolled course count, completed lesson count, and badge count.
2. THE Admin_App SHALL provide a search input on the Users page that filters Learners by name or email in real time.
3. WHEN an Admin clicks on a Learner, THE Admin_App SHALL display that Learner's full profile: name, email, enrolled courses, completed lessons, quiz scores, badges, streak, and learning time.
4. THE Admin_App SHALL provide the ability to reset a specific Learner's progress from the Learner detail view.

---

### Requirement 15: Admin App — Analytics Dashboard

**User Story:** As an Admin, I want to see platform-wide analytics, so that I can understand how learners are engaging with the content.

#### Acceptance Criteria

1. THE Admin_App SHALL display an Analytics dashboard showing total registered Learners, total Course enrollments, total completed Lessons, and total Badges awarded.
2. THE Admin_App SHALL display a per-Course enrollment count and average completion percentage on the Analytics dashboard.
3. THE Admin_App SHALL display the top five most-enrolled Courses on the Analytics dashboard.
4. THE Admin_App SHALL display the top five most-completed Lessons on the Analytics dashboard.

---

### Requirement 16: Shared Design Language and Navigation

**User Story:** As a user of either app, I want a consistent and polished visual experience, so that the platform feels professional and cohesive.

#### Acceptance Criteria

1. THE User_App SHALL use the Design_Language: dark navy background (`#0D0E1A`), sidebar (`#12132A`), card (`#181930`), hover (`#1E2040`), with orange, pink, green, and blue accents.
2. THE Admin_App SHALL use the same Design_Language as the User_App.
3. THE User_App SHALL provide a persistent left sidebar navigation with links to Dashboard, Star Tutors, Courses, Profile, and Support.
4. THE Admin_App SHALL provide a persistent left sidebar navigation with links to Dashboard, Courses, Teachers, Users, and Analytics.
5. WHEN a navigation item is active, THE User_App SHALL highlight it with its designated accent color in the sidebar.
6. WHEN a navigation item is active, THE Admin_App SHALL highlight it with its designated accent color in the sidebar.
7. THE User_App SHALL use Framer Motion for page transition animations and interactive element animations.

---

### Requirement 17: Property-Based Testing for Core Logic

**User Story:** As a developer, I want property-based tests for enrollment, progress tracking, and quiz scoring logic, so that I can be confident these core functions are correct across a wide range of inputs.

#### Acceptance Criteria

1. THE Zustand_Store enrollment logic SHALL satisfy the invariant: after enrolling in a Course, the Learner's `enrolledCourses` array length increases by exactly one, and the Course ID is present in the array.
2. THE Zustand_Store enrollment logic SHALL satisfy the idempotence property: enrolling in the same Course twice SHALL result in the same `enrolledCourses` array as enrolling once.
3. THE progress percentage calculation SHALL satisfy the invariant: for any set of completed lessons and total lessons, the result is always an integer in the range [0, 100].
4. THE progress percentage calculation SHALL satisfy the metamorphic property: completing more lessons never decreases the progress percentage.
5. THE Quiz_Score calculation SHALL satisfy the invariant: for any number of correct answers between 0 and the total question count, the score is always an integer in the range [0, 100].
6. THE Quiz_Score calculation SHALL satisfy the round-trip property: a score of 100 is produced if and only if all answers are correct, and a score of 0 is produced if and only if no answers are correct.
7. THE Zustand_Store `completeLesson` action SHALL satisfy the idempotence property: calling `completeLesson` with the same Lesson ID twice SHALL result in the same `completedLessons` array as calling it once.
