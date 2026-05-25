# LearnWithStars — Monorepo Layout

Three packages: two independent Vite React apps plus optional shared UI.

```
tutor/
├── user-app/          # Student platform (port 5173)
├── admin-app/         # Admin panel (port 5174)
└── shared-ui/         # Shared components (ModalShell, PageHeader, StatCard)
```

Each app has its **own** `package.json`, **own** React Router routes, and **own** Zustand store. **Authentication is fully separate** — no shared login session.

| App | Role | Storage key | Login |
|-----|------|-------------|-------|
| user-app | `student` | `learn-with-stars-user-storage` | student@learnwithstars.com / student123 |
| admin-app | `admin` | `learn-with-stars-admin-storage` | admin@learnwithstars.com / admin123 |

- Students cannot use admin credentials on port 5173 (redirected with error).
- Admins cannot use student credentials on port 5174 (redirected with error).
- `/admin/*` on user-app redirects home; student routes on admin-app redirect to admin login.

Legacy folders `LearnWithStars/` and `LearnWithStars-Admin/` can be deleted after stopping dev servers (copied into `user-app` / `admin-app`).

---

## User App — http://localhost:5173

```bash
cd user-app
npm install
npm run dev
```

Runs on port **5173** (`strictPort` — fails if the port is busy).

| Route | Purpose |
|-------|---------|
| `/` | Dashboard |
| `/select-teacher` | AI celebrity teachers |
| `/courses` | Browse & enroll |
| `/learn/:id` | Video lessons + quizzes |
| `/profile` | Progress & badges |
| `/login`, `/signup` | Auth |

**Store:** `src/store/useStore.ts` → `learn-with-stars-storage`

---

## Admin App — http://localhost:5174

```bash
cd admin-app
npm install
npm run dev
```

Runs on port **5174** (`strictPort` — fails if the port is busy).  
Equivalent: `npm run dev -- --port 5174`

| Route | Purpose |
|-------|---------|
| `/admin/login` | Admin auth |
| `/admin/dashboard` | Analytics |
| `/admin/courses` | Course CRUD |
| `/admin/celebrities` | AI teacher CRUD |
| `/admin/lessons` | Lesson CRUD |

**Login:** `admin@learnwithstars.com` / `admin123`  
**Store:** `src/store/adminStore.ts` → `learn-with-stars-admin-storage`

---

## Shared UI

```bash
# Consumed via file:../shared-ui in each app's package.json
```

Import in either app:

```tsx
import { ModalShell, PageHeader, StatCard } from '@learnwithstars/shared-ui';
```

Both apps alias `@learnwithstars/shared-ui` in `vite.config.ts` and scan `shared-ui/src` for Tailwind classes via `@source` in `index.css`.

---

## Run both apps at the same time

Use **two terminals** (each app is independent):

```bash
# Terminal 1 — User App
cd user-app
npm run dev
# → http://localhost:5173

# Terminal 2 — Admin App
cd admin-app
npm run dev
# → http://localhost:5174
```

Or from the repo root:

```bash
npm run dev:user   # port 5173
npm run dev:admin  # port 5174
```
