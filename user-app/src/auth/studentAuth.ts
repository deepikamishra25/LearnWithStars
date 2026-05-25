import type { StudentAccount } from './types';
import { ADMIN_ONLY_EMAIL } from './types';

export const SEED_STUDENT_ACCOUNTS: StudentAccount[] = [
  {
    email: 'student@learnwithstars.com',
    password: 'student123',
    name: 'Alex Star',
  },
  {
    email: 'demo@learn.com',
    password: 'demo123',
    name: 'Demo Student',
  },
];

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizePassword(password: string): string {
  return password;
}

export function isAdminEmail(email: string): boolean {
  return normalizeEmail(email) === ADMIN_ONLY_EMAIL;
}

export function findStudentAccount(
  accounts: StudentAccount[],
  email: string,
  password: string
): StudentAccount | undefined {
  const normalized = normalizeEmail(email);
  const pwd = normalizePassword(password);
  return accounts.find(
    (a) =>
      normalizeEmail(a.email) === normalized &&
      normalizePassword(a.password) === pwd
  );
}

export function emailTaken(accounts: StudentAccount[], email: string): boolean {
  const normalized = normalizeEmail(email);
  return accounts.some((a) => normalizeEmail(a.email) === normalized);
}
