export type AdminRole = 'admin';

export interface AdminSession {
  email: string;
  role: AdminRole;
  isAuthenticated: true;
}

/** Student portal credentials — rejected on admin login (user-app only). */
export const STUDENT_PORTAL_EMAILS = [
  'student@learnwithstars.com',
  'demo@learn.com',
] as const;
