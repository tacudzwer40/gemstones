export type UserRole = 'user' | 'mod' | 'admin';

export interface UserSummary {
  id: string;
  email: string;
  role: UserRole;
  isVerified: boolean;
}

export interface AuthPayload {
  sub: string;
  role: UserRole;
  email: string;
}
