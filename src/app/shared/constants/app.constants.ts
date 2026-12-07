export const APP_INFO = {
  name: 'Social Media Manager',
  tagline: 'Console',
  version: '2.6.0',
  copyrightYear: 2026,
  logoUrl: 'images/logo-mark.png',
} as const;

export const COPYRIGHT_TEXT = `© ${APP_INFO.copyrightYear} ${APP_INFO.name}. All rights reserved.`;

export const ROUTE_PATHS = {
  login: '/login',
  dashboard: '/admin/dashboard',
  users: '/admin/users',
  adminList: '/admin/admin-list',
  managerList: '/admin/manager-list',
} as const;

/** Mirrors `$breakpoints` in styles/_variable.scss. */
export const BREAKPOINT_QUERIES = {
  mobile: '(max-width: 767.98px)',
  tablet: '(max-width: 1199.98px)',
} as const;

export interface FooterLink {
  readonly label: string;
  /** Leave undefined until the page exists — the link renders disabled. */
  readonly url?: string;
}

export const FOOTER_LINKS: readonly FooterLink[] = [
  { label: 'Privacy Policy' },
  { label: 'Terms of Service' },
  { label: 'Support' },
];
