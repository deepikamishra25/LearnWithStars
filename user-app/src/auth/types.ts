export type UserRole = 'student';

export interface StudentAccount {
  email: string;
  password: string;
  name: string;
}

/** Admin credentials — rejected on student login (admin-app only). */
export const ADMIN_ONLY_EMAIL = 'admin@learnwithstars.com';
