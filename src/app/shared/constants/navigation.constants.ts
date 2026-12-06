import { ROUTE_PATHS } from './app.constants';

export interface NavItem {
  readonly id: string;
  readonly label: string;
  /** Material Symbols ligature name. */
  readonly icon: string;
  /** Only implemented screens get a route. */
  readonly route?: string;
  /** Visible for future development, but not navigable. */
  readonly disabled?: boolean;
  readonly children?: readonly NavItem[];
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid_view', route: ROUTE_PATHS.dashboard },
  {
    id: 'admins',
    label: 'Admins',
    icon: 'verified_user',
    children: [
      { id: 'admin-list', label: 'Admin List', icon: 'list', disabled: true },
      { id: 'manage-by-admin', label: 'Manage By Admin', icon: 'manage_accounts', disabled: true },
    ],
  },
  {
    id: 'managers',
    label: 'Managers',
    icon: 'group',
    children: [
      { id: 'manager-list', label: 'Manager List', icon: 'checklist', route: ROUTE_PATHS.managerList },
      { id: 'manager-activity', label: 'Manager Activity', icon: 'show_chart', disabled: true },
    ],
  },
  {
    id: 'social-accounts',
    label: 'Social Accounts',
    icon: 'share',
    children: [
      { id: 'connected-accounts', label: 'Connected Accounts', icon: 'link', disabled: true },
      { id: 'connect-account', label: 'Connect Account', icon: 'add_circle', disabled: true },
    ],
  },
  {
    id: 'content-management',
    label: 'Content Management',
    icon: 'description',
    children: [
      { id: 'all-posts', label: 'All Posts', icon: 'library_books', disabled: true },
      { id: 'create-post', label: 'Create Post', icon: 'edit_square', disabled: true },
      { id: 'scheduled-posts', label: 'Scheduled Posts', icon: 'schedule', disabled: true },
      { id: 'drafts', label: 'Drafts', icon: 'draft', disabled: true },
    ],
  },
  { id: 'content-calendar', label: 'Content Calendar', icon: 'calendar_month', disabled: true },
  { id: 'reports', label: 'Reports', icon: 'bar_chart', disabled: true },
  { id: 'settings', label: 'Settings', icon: 'settings', disabled: true },
];

export const SIDEBAR_FOOTER = {
  helpLabel: 'Help Center',
  helpIcon: 'help',
} as const;
