import { STUDENT_PORTAL_EMAILS } from './types';

export const ADMIN_EMAIL = 'admin@learnwithstars.com';
export const ADMIN_PASSWORD = 'admin123';

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validateAdminCredentials(
  email: string,
  password: string
): boolean {
  return (
    normalizeEmail(email) === ADMIN_EMAIL && password === ADMIN_PASSWORD
  );
}

export function isStudentPortalEmail(email: string): boolean {
  const normalized = normalizeEmail(email);
  return STUDENT_PORTAL_EMAILS.some((e) => e === normalized);
}
