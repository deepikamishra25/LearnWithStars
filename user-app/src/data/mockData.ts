// â”€â”€â”€ Interfaces & Types â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export type CourseCategory =
  | 'Python'
  | 'CSS'
  | 'JavaScript'
  | 'React'
  | 'Node.js'
  | 'MERN'
  | 'SQL'
  | 'TypeScript';

export interface QuizQuestion {
  question: string;
  options: [string, string, string, string];
  correctAnswer: number; // index 0â€“3
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  description: string;
  videoUrl: string;
  resources: string[];
  quiz?: QuizQuestion[];
}

export interface CourseSection {
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  /** Default suggested AI celebrity; learner may override via activeCelebrityId */
  teacherId: string;
  duration: string;
  category: CourseCategory;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  coverImage: string;
  enrolledCount: number;
  syllabus: CourseSection[];
}

export type ProfessionIconId = 'trophy' | 'code' | 'zap' | 'film' | 'landmark';

export interface AI_Teacher {
  id: string;
  name: string;
  role: string;
  /** @deprecated Use professionIcon — kept for admin form compatibility */
  avatar: string;
  professionIcon: ProfessionIconId;
  rating: number;
  reviewCount: number;
  bio: string;
  quote: string;
  backgroundImage: string;
  accentColor: string;
}

/** Per-lesson video when a specific celebrity is the active instructor */
export interface LessonCelebrityMedia {
  lessonId: string;
  celebrityId: string;
  videoUrl: string;
  voiceLabel: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
}

// â”€â”€â”€ Video URL Pool â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
];

// â”€â”€â”€ AI Teachers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const teachers: AI_Teacher[] = [
  {
    id: 'ai-sachin',
    name: 'AI-Sachin Tendulkar',
    role: 'Cricket Legend & Python Coach',
    avatar: '',
    professionIcon: 'trophy',
    rating: 4.98,
    reviewCount: 22400,
    bio: 'AI-Sachin brings the discipline of sport to Python fundamentals — patience, practice, and precision in every line of code you write.',
    quote: 'Focus on the basics. Champions are built one practice session at a time — same with Python.',
    backgroundImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&q=80',
    accentColor: '#4B8BF5',
  },
  {
    id: 'ai-virat',
    name: 'AI-Virat Kohli',
    role: 'Modern Icon & Web Styling Mentor',
    avatar: '',
    professionIcon: 'code',
    rating: 4.97,
    reviewCount: 19800,
    bio: 'AI-Virat teaches CSS, JavaScript, and React with aggressive clarity — bold layouts, clean components, and confidence on the pitch of the browser.',
    quote: 'Style with intent. Every selector should have a purpose, just like every shot in the innings.',
    backgroundImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
    accentColor: '#00E5A3',
  },
  {
    id: 'ai-hardik',
    name: 'AI-Hardik Pandya',
    role: 'All-Rounder & Full-Stack Energizer',
    avatar: '',
    professionIcon: 'zap',
    rating: 4.95,
    reviewCount: 16200,
    bio: 'AI-Hardik powers through React and Node.js lessons with high energy — APIs, components, and backend flows explained like match highlights.',
    quote: 'Play fearless code. Ship features fast, refactor smarter, celebrate the wins.',
    backgroundImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80',
    accentColor: '#FF7A00',
  },
  {
    id: 'ai-salman',
    name: 'AI-Salman Khan',
    role: 'Superstar Host & MERN Showman',
    avatar: '',
    professionIcon: 'film',
    rating: 4.96,
    reviewCount: 24100,
    bio: 'AI-Salman makes the MERN stack feel like a blockbuster — MongoDB, Express, React, and Node.js woven into one unforgettable learning arc.',
    quote: 'Blockbuster apps need blockbuster architecture. Build the full stack with swagger.',
    backgroundImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80',
    accentColor: '#FF4B91',
  },
  {
    id: 'ai-modi',
    name: 'AI-Narendra Modi',
    role: 'Nation Builder & Data Systems Guide',
    avatar: '',
    professionIcon: 'landmark',
    rating: 4.94,
    reviewCount: 17500,
    bio: 'AI-Modi guides SQL and TypeScript with structured vision — databases that scale nations and types that scale codebases.',
    quote: 'Digital infrastructure starts with solid data and strict types. Build for tomorrow.',
    backgroundImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200&q=80',
    accentColor: '#FFD600',
  },
];

// ─── Syllabus & quiz helpers ─────────────────────────────────────────────────

function quizPair(topic: string, prefix: string): QuizQuestion[] {
  return [
    {
      question: `What is a core concept in ${topic}?`,
      options: [
        `${prefix} fundamentals and best practices`,
        'Unrelated hardware drivers only',
        'Only print statements without logic',
        'Avoiding all documentation',
      ],
      correctAnswer: 0,
    },
    {
      question: `Which approach does AI instruction recommend for ${topic}?`,
      options: [
        'Skip testing entirely',
        'Write clear, readable code and verify behavior',
        'Never use version control',
        'Copy code without understanding',
      ],
      correctAnswer: 1,
    },
  ];
}

function lesson(
  id: string,
  title: string,
  duration: string,
  description: string,
  videoIndex: number,
  topic: string,
  resources: string[]
): Lesson {
  return {
    id,
    title,
    duration,
    description,
    videoUrl: VIDEOS[videoIndex % VIDEOS.length],
    resources,
    quiz: quizPair(topic, title.split(' ')[0] ?? topic),
  };
}

function section(title: string, lessons: Lesson[]): CourseSection {
  return { title, lessons };
}

interface CourseSeed {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  teacherId: string;
  duration: string;
  category: CourseCategory;
  level: Course['level'];
  coverImage: string;
  enrolledCount: number;
  sections: CourseSection[];
}

function buildCourse(seed: CourseSeed): Course {
  return {
    id: seed.id,
    title: seed.title,
    description: seed.description,
    longDescription: seed.longDescription,
    teacherId: seed.teacherId,
    duration: seed.duration,
    category: seed.category,
    level: seed.level,
    coverImage: seed.coverImage,
    enrolledCount: seed.enrolledCount,
    syllabus: seed.sections,
  };
}

const COVER = {
  python: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80',
  css: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80',
  js: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80',
  react: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
  node: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
  mern: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
  sql: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80',
  ts: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80',
};

export const courses: Course[] = [
  buildCourse({
    id: 'python-fundamentals',
    title: 'Python Fundamentals with Linus',
    description: 'Master Python syntax, data structures, and clean coding habits with AI-Linus Torvalds.',
    longDescription:
      'Start your Python journey with systems-thinking clarity. Learn variables, control flow, functions, and modules through hands-on exercises guided by AI-Linus.',
    teacherId: 'ai-sachin',
    duration: '6h 20m • 8 Lessons',
    category: 'Python',
    level: 'Beginner',
    coverImage: COVER.python,
    enrolledCount: 12400,
    sections: [
      section('Getting Started', [
        lesson('linus-py-1', 'Your First Python Program', '28m', 'Run Python locally and write hello-world with style.', 0, 'Python', ['setup-guide.pdf']),
        lesson('linus-py-2', 'Variables & Types', '35m', 'Understand dynamic typing, strings, and numbers.', 1, 'Python', ['types-cheatsheet.pdf']),
      ]),
      section('Core Logic', [
        lesson('linus-py-3', 'Control Flow', '40m', 'if/else, loops, and readable branching.', 2, 'Python', []),
        lesson('linus-py-4', 'Functions & Modules', '45m', 'Organize code into reusable units.', 3, 'Python', ['functions-workbook.pdf']),
      ]),
    ],
  }),
  buildCourse({
    id: 'advanced-python-automation',
    title: 'Advanced Python & Automation',
    description: 'Scripting, file I/O, APIs, and automation patterns for real-world workflows.',
    longDescription:
      'Go beyond basics with pathlib, requests, scheduling, and testable automation scripts — the Linus way: simple, correct, fast.',
    teacherId: 'ai-sachin',
    duration: '8h 10m • 8 Lessons',
    category: 'Python',
    level: 'Advanced',
    coverImage: COVER.python,
    enrolledCount: 8200,
    sections: [
      section('Automation Basics', [
        lesson('linus-py-5', 'File System Automation', '38m', 'Automate repetitive tasks with pathlib and shutil.', 4, 'Python automation', []),
        lesson('linus-py-6', 'Working with APIs', '42m', 'Fetch and process JSON from REST endpoints.', 5, 'Python APIs', ['api-patterns.pdf']),
      ]),
      section('Production Scripts', [
        lesson('linus-py-7', 'Testing & Logging', '36m', 'pytest basics and structured logging.', 6, 'Python testing', []),
        lesson('linus-py-8', 'Packaging Scripts', '44m', 'CLI tools with argparse and virtual environments.', 7, 'Python packaging', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'modern-css-mastery',
    title: 'Modern CSS Mastery',
    description: 'Flexbox, Grid, custom properties, and responsive design with AI-Ada Lovelace.',
    longDescription:
      'Build beautiful, accessible layouts using modern CSS. Learn specificity, the cascade, and component-friendly styling patterns.',
    teacherId: 'ai-virat',
    duration: '5h 40m • 8 Lessons',
    category: 'CSS',
    level: 'Beginner',
    coverImage: COVER.css,
    enrolledCount: 15600,
    sections: [
      section('Layout Foundations', [
        lesson('ada-css-1', 'The Box Model', '30m', 'Margin, padding, border, and box-sizing.', 0, 'CSS', ['box-model.pdf']),
        lesson('ada-css-2', 'Flexbox Layouts', '38m', 'Align and distribute content with flex.', 1, 'CSS flexbox', []),
      ]),
      section('Modern Techniques', [
        lesson('ada-css-3', 'CSS Grid', '40m', 'Two-dimensional layouts with grid tracks.', 2, 'CSS grid', []),
        lesson('ada-css-4', 'Custom Properties', '35m', 'Theming with CSS variables.', 3, 'CSS variables', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'css-animations-layouts',
    title: 'CSS Animations & Layouts',
    description: 'Transitions, keyframes, and motion-safe UI patterns for polished interfaces.',
    longDescription:
      'Animate the web elegantly. Master transitions, transforms, and keyframe animations while respecting accessibility and performance.',
    teacherId: 'ai-virat',
    duration: '6h • 8 Lessons',
    category: 'CSS',
    level: 'Intermediate',
    coverImage: COVER.css,
    enrolledCount: 9800,
    sections: [
      section('Motion Design', [
        lesson('ada-css-5', 'Transitions & Transforms', '32m', 'Smooth state changes and 2D transforms.', 4, 'CSS animation', []),
        lesson('ada-css-6', 'Keyframe Animations', '36m', '@keyframes and animation timing functions.', 5, 'CSS keyframes', []),
      ]),
      section('Advanced Layout', [
        lesson('ada-css-7', 'Responsive Patterns', '40m', 'Container queries and mobile-first layouts.', 6, 'responsive CSS', []),
        lesson('ada-css-8', 'Print & Accessibility', '34m', 'Media queries for print and reduced motion.', 7, 'accessible CSS', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'javascript-zero-to-hero',
    title: 'JavaScript: From Zero to Hero',
    description: 'Variables, functions, DOM APIs, and ES6+ features for the modern web.',
    longDescription:
      'Learn JavaScript from first principles through interactive examples. Understand scope, closures, arrays, objects, and the event loop.',
    teacherId: 'ai-virat',
    duration: '7h • 8 Lessons',
    category: 'JavaScript',
    level: 'Beginner',
    coverImage: COVER.js,
    enrolledCount: 22100,
    sections: [
      section('JavaScript Core', [
        lesson('ada-js-1', 'Syntax & Types', '35m', 'let, const, primitives, and coercion pitfalls.', 0, 'JavaScript', ['js-basics.pdf']),
        lesson('ada-js-2', 'Functions & Scope', '40m', 'Arrow functions, closures, and hoisting.', 1, 'JavaScript functions', []),
      ]),
      section('Browser APIs', [
        lesson('ada-js-3', 'DOM Manipulation', '38m', 'Select, modify, and listen to DOM events.', 2, 'DOM', []),
        lesson('ada-js-4', 'ES6+ Features', '42m', 'Destructuring, spread, modules, and classes.', 3, 'ES6 JavaScript', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'async-js-es2024',
    title: 'Async JS & ES2024',
    description: 'Promises, async/await, fetch, and modern JavaScript patterns.',
    longDescription:
      'Master asynchronous JavaScript for real applications. Handle errors, parallel requests, and the latest ECMAScript additions.',
    teacherId: 'ai-virat',
    duration: '6h 30m • 8 Lessons',
    category: 'JavaScript',
    level: 'Intermediate',
    coverImage: COVER.js,
    enrolledCount: 11400,
    sections: [
      section('Async Fundamentals', [
        lesson('ada-js-5', 'Callbacks to Promises', '36m', 'Evolve from callbacks to Promise chains.', 4, 'async JavaScript', []),
        lesson('ada-js-6', 'async/await', '40m', 'Readable async flow with try/catch.', 5, 'async await', []),
      ]),
      section('Modern Patterns', [
        lesson('ada-js-7', 'Fetch & Error Handling', '38m', 'HTTP requests and robust error paths.', 6, 'fetch API', []),
        lesson('ada-js-8', 'ES2024 Highlights', '34m', 'New syntax and APIs worth adopting.', 7, 'ES2024', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'react-fundamentals',
    title: 'React Fundamentals',
    description: 'Components, props, state, and hooks for building interactive UIs.',
    longDescription:
      'Build React apps from scratch. Learn JSX, component composition, useState, useEffect, and lifting state up.',
    teacherId: 'ai-virat',
    duration: '8h • 8 Lessons',
    category: 'React',
    level: 'Beginner',
    coverImage: COVER.react,
    enrolledCount: 18900,
    sections: [
      section('React Basics', [
        lesson('ada-react-1', 'Components & JSX', '38m', 'Functional components and JSX rules.', 0, 'React', ['jsx-guide.pdf']),
        lesson('ada-react-2', 'Props & State', '42m', 'Data flow and useState patterns.', 1, 'React state', []),
      ]),
      section('Hooks & Effects', [
        lesson('ada-react-3', 'useEffect', '40m', 'Side effects, dependencies, and cleanup.', 2, 'React hooks', []),
        lesson('ada-react-4', 'Lists & Keys', '36m', 'Rendering collections efficiently.', 3, 'React lists', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'advanced-react-patterns',
    title: 'Advanced React Patterns',
    description: 'Context, custom hooks, performance, and scalable component architecture.',
    longDescription:
      'Level up with compound components, context providers, memoization, and patterns used in production React codebases.',
    teacherId: 'ai-virat',
    duration: '7h 45m • 8 Lessons',
    category: 'React',
    level: 'Advanced',
    coverImage: COVER.react,
    enrolledCount: 10200,
    sections: [
      section('Architecture', [
        lesson('ada-react-5', 'Context API', '40m', 'Share state without prop drilling.', 4, 'React context', []),
        lesson('ada-react-6', 'Custom Hooks', '42m', 'Extract reusable logic into hooks.', 5, 'custom hooks', []),
      ]),
      section('Performance', [
        lesson('ada-react-7', 'Memoization', '38m', 'useMemo, useCallback, and React.memo.', 6, 'React performance', []),
        lesson('ada-react-8', 'Error Boundaries', '36m', 'Graceful failure handling in trees.', 7, 'React errors', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'nodejs-express-essentials',
    title: 'Node.js & Express Essentials',
    description: 'Build server-side JavaScript apps with Express routing and middleware.',
    longDescription:
      'Learn Node.js fundamentals and Express patterns. Create REST endpoints, middleware chains, and environment-based configuration.',
    teacherId: 'ai-hardik',
    duration: '7h 20m • 8 Lessons',
    category: 'Node.js',
    level: 'Beginner',
    coverImage: COVER.node,
    enrolledCount: 14300,
    sections: [
      section('Node Foundations', [
        lesson('grace-node-1', 'Node Runtime', '32m', 'Modules, npm, and the event loop on the server.', 0, 'Node.js', []),
        lesson('grace-node-2', 'Express Setup', '38m', 'Routes, middleware, and JSON bodies.', 1, 'Express', ['express-cheatsheet.pdf']),
      ]),
      section('API Building', [
        lesson('grace-node-3', 'REST Design', '40m', 'Resources, status codes, and CRUD routes.', 2, 'REST APIs', []),
        lesson('grace-node-4', 'Error Middleware', '36m', 'Centralized error handling patterns.', 3, 'Express errors', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'building-rest-apis-node',
    title: 'Building REST APIs with Node',
    description: 'Authentication, validation, and production-ready API design.',
    longDescription:
      'Design secure, documented APIs with JWT auth, input validation, and testing strategies — taught with AI-Hardik energy and clarity.',
    teacherId: 'ai-hardik',
    duration: '8h • 8 Lessons',
    category: 'Node.js',
    level: 'Intermediate',
    coverImage: COVER.node,
    enrolledCount: 9100,
    sections: [
      section('Security', [
        lesson('grace-node-5', 'JWT Authentication', '42m', 'Issue and verify tokens in Express.', 4, 'JWT', []),
        lesson('grace-node-6', 'Input Validation', '38m', 'Validate payloads before business logic.', 5, 'API validation', []),
      ]),
      section('Production', [
        lesson('grace-node-7', 'API Testing', '40m', 'Supertest and integration test patterns.', 6, 'API testing', []),
        lesson('grace-node-8', 'Deployment Basics', '44m', 'Environment variables and process managers.', 7, 'Node deployment', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'fullstack-mern-development',
    title: 'Full-Stack MERN Development',
    description: 'MongoDB, Express, React, and Node.js end-to-end application building.',
    longDescription:
      'Connect all four MERN layers. Model data in MongoDB, expose Express APIs, and consume them from a React frontend.',
    teacherId: 'ai-salman',
    duration: '10h • 8 Lessons',
    category: 'MERN',
    level: 'Intermediate',
    coverImage: COVER.mern,
    enrolledCount: 16700,
    sections: [
      section('Data Layer', [
        lesson('dennis-mern-1', 'MongoDB & Mongoose', '45m', 'Schemas, models, and CRUD operations.', 0, 'MongoDB', []),
        lesson('dennis-mern-2', 'Express + Mongo', '42m', 'Wire database calls into API routes.', 1, 'MERN backend', []),
      ]),
      section('Full Stack', [
        lesson('dennis-mern-3', 'React Client', '40m', 'Fetch data and manage UI state.', 2, 'MERN frontend', []),
        lesson('dennis-mern-4', 'Project Structure', '38m', 'Monorepo vs split repos for MERN apps.', 3, 'MERN architecture', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'mern-advanced-auth-deployment',
    title: 'MERN Advanced: Auth & Deployment',
    description: 'OAuth flows, role-based access, Docker, and cloud deployment for MERN apps.',
    longDescription:
      'Ship MERN applications to production with secure auth, environment separation, and deployment pipelines.',
    teacherId: 'ai-salman',
    duration: '9h 30m • 8 Lessons',
    category: 'MERN',
    level: 'Advanced',
    coverImage: COVER.mern,
    enrolledCount: 7400,
    sections: [
      section('Auth', [
        lesson('dennis-mern-5', 'Session vs JWT', '40m', 'Choose the right auth model for MERN.', 4, 'MERN auth', []),
        lesson('dennis-mern-6', 'Role-Based Access', '42m', 'Protect routes by user role.', 5, 'RBAC', []),
      ]),
      section('Deploy', [
        lesson('dennis-mern-7', 'Dockerize MERN', '44m', 'Containers for API and client.', 6, 'Docker MERN', []),
        lesson('dennis-mern-8', 'Cloud Deploy', '46m', 'Deploy API and static React builds.', 7, 'MERN deployment', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'sql-for-developers',
    title: 'SQL for Developers',
    description: 'SELECT, JOINs, aggregates, and relational modeling for application devs.',
    longDescription:
      'Write efficient SQL for app backends. Learn normalization, indexes, and queries developers use every day.',
    teacherId: 'ai-modi',
    duration: '6h • 8 Lessons',
    category: 'SQL',
    level: 'Beginner',
    coverImage: COVER.sql,
    enrolledCount: 19800,
    sections: [
      section('Query Basics', [
        lesson('grace-sql-1', 'SELECT & WHERE', '30m', 'Filter and project rows from tables.', 0, 'SQL', ['sql-basics.pdf']),
        lesson('grace-sql-2', 'JOINs', '38m', 'Inner, left, and many-to-many relationships.', 1, 'SQL joins', []),
      ]),
      section('Data Modeling', [
        lesson('grace-sql-3', 'Aggregates', '36m', 'GROUP BY, HAVING, and window intro.', 2, 'SQL aggregates', []),
        lesson('grace-sql-4', 'Normalization', '40m', '1NF through 3NF with practical examples.', 3, 'database design', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'advanced-sql-database-design',
    title: 'Advanced SQL & Database Design',
    description: 'Indexes, transactions, stored procedures, and performance tuning.',
    longDescription:
      'Optimize databases for scale. Understand indexing strategies, ACID transactions, and query plans.',
    teacherId: 'ai-modi',
    duration: '7h 15m • 8 Lessons',
    category: 'SQL',
    level: 'Advanced',
    coverImage: COVER.sql,
    enrolledCount: 8600,
    sections: [
      section('Performance', [
        lesson('grace-sql-5', 'Indexes', '38m', 'B-tree indexes and when to add them.', 4, 'SQL indexes', []),
        lesson('grace-sql-6', 'Transactions', '40m', 'ACID, isolation levels, and deadlocks.', 5, 'SQL transactions', []),
      ]),
      section('Advanced SQL', [
        lesson('grace-sql-7', 'Subqueries & CTEs', '42m', 'Readable complex queries with WITH.', 6, 'SQL CTEs', []),
        lesson('grace-sql-8', 'Query Plans', '36m', 'EXPLAIN and optimizing slow queries.', 7, 'SQL performance', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'typescript-fundamentals',
    title: 'TypeScript Fundamentals',
    description: 'Static types, interfaces, generics, and strict compiler settings.',
    longDescription:
      'Add mathematical rigor to JavaScript with TypeScript. Learn basic types, unions, interfaces, and tsconfig best practices.',
    teacherId: 'ai-modi',
    duration: '6h 45m • 8 Lessons',
    category: 'TypeScript',
    level: 'Beginner',
    coverImage: COVER.ts,
    enrolledCount: 17500,
    sections: [
      section('Types', [
        lesson('turing-ts-1', 'Basic Types', '34m', 'Primitives, arrays, tuples, and enums.', 0, 'TypeScript', []),
        lesson('turing-ts-2', 'Interfaces', '38m', 'Shape objects and optional properties.', 1, 'TypeScript interfaces', []),
      ]),
      section('Compiler', [
        lesson('turing-ts-3', 'tsconfig.json', '36m', 'strict mode and module resolution.', 2, 'TypeScript config', []),
        lesson('turing-ts-4', 'Unions & Literals', '40m', 'Discriminated unions for safe branching.', 3, 'TypeScript unions', []),
      ]),
    ],
  }),
  buildCourse({
    id: 'typescript-advanced-patterns',
    title: 'TypeScript Advanced Patterns',
    description: 'Generics, utility types, conditional types, and library authoring.',
    longDescription:
      'Master advanced TypeScript for framework authors and senior engineers. Build type-safe APIs with generics and mapped types.',
    teacherId: 'ai-modi',
    duration: '8h • 8 Lessons',
    category: 'TypeScript',
    level: 'Advanced',
    coverImage: COVER.ts,
    enrolledCount: 9900,
    sections: [
      section('Generics', [
        lesson('turing-ts-5', 'Generic Functions', '42m', 'Type parameters and constraints.', 4, 'TypeScript generics', []),
        lesson('turing-ts-6', 'Utility Types', '40m', 'Partial, Pick, Omit, and Record.', 5, 'utility types', []),
      ]),
      section('Type-Level', [
        lesson('turing-ts-7', 'Conditional Types', '44m', 'infer and distributive conditionals.', 6, 'conditional types', []),
        lesson('turing-ts-8', 'Publishing Types', '38m', 'Declaration files and .d.ts bundles.', 7, 'TypeScript libraries', []),
      ]),
    ],
  }),
];

const CELEBRITY_IDS = teachers.map((t) => t.id);

function buildLessonCelebrityMedia(): LessonCelebrityMedia[] {
  const entries: LessonCelebrityMedia[] = [];
  let lessonIndex = 0;

  for (const course of courses) {
    for (const section of course.syllabus) {
      for (const lesson of section.lessons) {
        CELEBRITY_IDS.forEach((celebrityId, celebrityOffset) => {
          const videoIndex =
            (lessonIndex * CELEBRITY_IDS.length + celebrityOffset) % VIDEOS.length;
          const celebrity = teachers.find((t) => t.id === celebrityId)!;
          entries.push({
            lessonId: lesson.id,
            celebrityId,
            videoUrl: VIDEOS[videoIndex],
            voiceLabel: `AI Voice — ${celebrity.name}`,
          });
        });
        lessonIndex += 1;
      }
    }
  }

  return entries;
}

export const lessonCelebrityMedia: LessonCelebrityMedia[] =
  buildLessonCelebrityMedia();

export const initialBadges: Badge[] = [
  {
    id: 'first-steps',
    title: 'Star Pupil',
    description: 'Enrolled in your first coding course.',
    iconName: 'Star',
    unlocked: false,
  },
  {
    id: 'lesson-completed',
    title: 'First Milestone',
    description: 'Completed your first lesson.',
    iconName: 'CheckCircle',
    unlocked: false,
  },
  {
    id: 'perfect-quiz',
    title: 'Brilliant Mind',
    description: 'Scored 100% on a lesson quiz.',
    iconName: 'Brain',
    unlocked: false,
  },
  {
    id: 'teacher-explorer',
    title: 'Master Apprentice',
    description: 'Visited all five AI celebrity teachers.',
    iconName: 'Users',
    unlocked: false,
  },
  {
    id: 'course-completed',
    title: 'Graduated Scholar',
    description: 'Completed every lesson in a course.',
    iconName: 'GraduationCap',
    unlocked: false,
  },
];