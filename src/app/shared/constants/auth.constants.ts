// Development-only, fictional data. Replace with real auth when APIs are ready.

export interface AuthUser {
  readonly name: string;
  readonly email: string;
  readonly role: string;
  readonly avatarUrl?: string;
}

export const DEMO_USER: AuthUser = {
  name: 'Anaytullah Rahmani',
  email: 'admin@smm-demo.in',
  role: 'Super Admin',
  avatarUrl: 'images/avatar.svg',
};

export const DEMO_CREDENTIALS = {
  email: 'admin@gmail.com',
  password: 'Admin@123',
} as const;

export const AUTH_STORAGE_KEY = 'smm.auth.user';

export const NOTIFICATION_COUNT = 8;

export type ProfileAction = 'profile' | 'settings' | 'change-password' | 'logout';

export interface ProfileMenuItem {
  readonly id: ProfileAction;
  readonly label: string;
  readonly icon: string;
  readonly disabled?: boolean;
  readonly danger?: boolean;
  readonly dividerBefore?: boolean;
}

export const PROFILE_MENU: readonly ProfileMenuItem[] = [
  { id: 'profile', label: 'My Profile', icon: 'person', disabled: true },
  { id: 'settings', label: 'Settings', icon: 'settings', disabled: true },
  { id: 'change-password', label: 'Change Password', icon: 'lock', disabled: true },
  { id: 'logout', label: 'Logout', icon: 'logout', danger: true, dividerBefore: true },
];
