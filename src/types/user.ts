/**
 * User types for FeatherFind authentication
 */

export type UserRole = 'Player' | 'Creator' | 'Admin';

export type AvatarType = 'Default' | 'Preset' | 'Custom';

export interface User {
  id: string;
  username: string;
  email: string;
  displayName: string;
  role: UserRole;
  avatarType: AvatarType;
  avatarData: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  lastLoginAt: string | null;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  displayName: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
}
