import { ContentPerformance, PlatformShare, RecentActivity } from '../../features/dashboard/dashboard.model';
import { SummaryMetric } from '../components/summary-card/summary-card.model';
import { SelectOption } from './common.constants';
import { MANAGER_LIST } from './manager.constants';

export const DASHBOARD_WELCOME = 'Welcome back! Here is what is happening across your social channels.';

export const DATE_RANGE_OPTIONS: readonly SelectOption[] = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: 'year', label: 'This year' },
];
export const DEFAULT_DATE_RANGE = '30d';

export const DASHBOARD_SUMMARY: readonly SummaryMetric[] = [
  { id: 'admins', label: 'Total Admins', value: 18, change: '+2', icon: 'verified_user', tone: 'primary', trend: [8, 9, 9, 11, 12, 14, 18] },
  { id: 'managers', label: 'Total Managers', value: MANAGER_LIST.length, change: '+8', icon: 'group', tone: 'success', trend: [6, 10, 8, 14, 12, 18, 17] },
  { id: 'accounts', label: 'Connected Social Accounts', value: 64, change: '+5', icon: 'share', tone: 'warning', trend: [3, 6, 4, 8, 7, 11, 10] },
  { id: 'posts', label: 'Published Posts', value: '1,284', change: '+12%', icon: 'article', tone: 'neutral', trend: [5, 7, 6, 9, 12, 11, 15] },
];

export const CONTENT_PERFORMANCE: ContentPerformance = {
  labels: ['01 Nov', '05 Nov', '09 Nov', '13 Nov', '17 Nov', '21 Nov', '25 Nov', '29 Nov'],
  published: { label: 'Published Posts', data: [32, 41, 38, 52, 47, 61, 58, 72] },
  engagement: { label: 'Engagement (K)', data: [12.4, 15.1, 14.2, 19.8, 18.6, 24.3, 22.9, 28.7] },
};

export const PLATFORM_DISTRIBUTION: readonly PlatformShare[] = [
  { platform: 'Facebook', value: 32, accounts: 20 },
  { platform: 'Instagram', value: 28, accounts: 18 },
  { platform: 'LinkedIn', value: 18, accounts: 12 },
  { platform: 'YouTube', value: 12, accounts: 8 },
  { platform: 'X', value: 10, accounts: 6 },
];

export const RECENT_ACTIVITY_COLUMNS: readonly string[] = ['user', 'activity', 'module', 'dateTime', 'status'];

export const RECENT_ACTIVITY: readonly RecentActivity[] = [
  { id: 'ACT-301', user: 'Priya Sharma', activity: 'Published "Diwali Offers" carousel', module: 'Content Management', dateTime: '2026-11-30T18:42:00', status: 'Success' },
  { id: 'ACT-300', user: 'Rohan Verma', activity: 'Scheduled 6 posts for next week', module: 'Content Calendar', dateTime: '2026-11-30T16:15:00', status: 'Scheduled' },
  { id: 'ACT-299', user: 'Faizan Ali', activity: 'Added new manager Aarav Mehta', module: 'Managers', dateTime: '2026-11-30T12:08:00', status: 'Success' },
  { id: 'ACT-298', user: 'Sneha Iyer', activity: 'Connected Instagram business account', module: 'Social Accounts', dateTime: '2026-11-29T19:27:00', status: 'Pending' },
  { id: 'ACT-297', user: 'Kabir Khan', activity: 'YouTube upload failed — token expired', module: 'Social Accounts', dateTime: '2026-11-29T10:51:00', status: 'Failed' },
  { id: 'ACT-296', user: 'Ritika Das', activity: 'Updated role for Neha Kapoor', module: 'Managers', dateTime: '2026-11-28T15:33:00', status: 'Success' },
];
