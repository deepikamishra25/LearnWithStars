import type { StudentAccount } from './types';
import { SEED_STUDENT_ACCOUNTS, normalizeEmail } from './studentAuth';

const ACCOUNTS_STORAGE_KEY = 'learn-with-stars-student-accounts';
const ZUSTAND_STORAGE_KEY = 'learn-with-stars-user-storage';

const SEED_EMAILS = new Set(
  SEED_STUDENT_ACCOUNTS.map((a) => normalizeEmail(a.email))
);

function isCustomAccount(account: StudentAccount): boolean {
  return !SEED_EMAILS.has(normalizeEmail(account.email));
}

/** Merge seed demo accounts with user-registered accounts (custom wins on email). */
export function mergeStudentAccounts(
  custom: StudentAccount[]
): StudentAccount[] {
  const byEmail = new Map<string, StudentAccount>();

  for (const account of SEED_STUDENT_ACCOUNTS) {
    byEmail.set(normalizeEmail(account.email), { ...account });
  }

  for (const account of custom) {
    byEmail.set(normalizeEmail(account.email), {
      email: normalizeEmail(account.email),
      password: account.password,
      name: account.name.trim(),
    });
  }

  return Array.from(byEmail.values());
}

export function loadCustomStudentAccounts(): StudentAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return migrateCustomAccountsFromZustand();
    const parsed = JSON.parse(raw) as StudentAccount[];
    if (!Array.isArray(parsed)) return [];
    return parsed.map((a) => ({
      email: normalizeEmail(a.email),
      password: a.password,
      name: a.name?.trim() || 'Student',
    }));
  } catch {
    return [];
  }
}

export function loadAllStudentAccounts(): StudentAccount[] {
  return mergeStudentAccounts(loadCustomStudentAccounts());
}

export function saveCustomStudentAccounts(accounts: StudentAccount[]): void {
  const custom = accounts.filter(isCustomAccount);
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(custom));
}

export function persistStudentAccountRegistry(accounts: StudentAccount[]): void {
  saveCustomStudentAccounts(accounts);
}

/** Recover accounts saved only inside the zustand persist blob (older builds). */
function migrateCustomAccountsFromZustand(): StudentAccount[] {
  try {
    const raw = localStorage.getItem(ZUSTAND_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as {
      state?: { studentAccounts?: StudentAccount[] };
    };
    const fromState = parsed.state?.studentAccounts;
    if (!Array.isArray(fromState)) return [];

    const custom = fromState
      .filter(isCustomAccount)
      .map((a) => ({
        email: normalizeEmail(a.email),
        password: a.password,
        name: a.name?.trim() || 'Student',
      }));

    if (custom.length > 0) {
      saveCustomStudentAccounts(custom);
    }
    return custom;
  } catch {
    return [];
  }
}
