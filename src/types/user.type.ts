export type UserRole = "admin" | "client";

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  role: UserRole;
  isEmailVerified: boolean;
  isActivated: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};
