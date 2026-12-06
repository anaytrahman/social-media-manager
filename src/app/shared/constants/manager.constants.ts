import { Manager, ManagerFilters, ManagerStatus } from '../../features/managers/manager-list/manager.model';
import { SummaryTone } from '../components/summary-card/summary-card.model';
import { SelectOption, toSelectOptions } from './common.constants';

// ---- Dropdown options ----------------------------------------------
export const MANAGER_ROLES: readonly string[] = [
  'Senior Manager',
  'Content Manager',
  'Campaign Manager',
  'Community Manager',
  'Social Media Manager',
  'Brand Manager',
];

export const MANAGER_STATUSES: readonly ManagerStatus[] = ['Active', 'Pending', 'Inactive'];

export const MANAGER_CITIES: readonly string[] = [
  'New Delhi',
  'Mumbai',
  'Bengaluru',
  'Chennai',
  'Kolkata',
  'Pune',
  'Jaipur',
  'Hyderabad',
  'Kochi',
  'Lucknow',
  'Ahmedabad',
  'Patna',
];

export const ACTION_BY_USERS: readonly string[] = ['Anaytullah Rahmani', 'Faizan Ali', 'Ritika Das'];

export const MANAGER_FILTER_OPTIONS: Readonly<Record<'roles' | 'statuses' | 'cities' | 'actionBy', SelectOption[]>> = {
  roles: toSelectOptions(MANAGER_ROLES),
  statuses: toSelectOptions(MANAGER_STATUSES),
  cities: toSelectOptions(MANAGER_CITIES),
  actionBy: toSelectOptions(ACTION_BY_USERS),
};

export const EMPTY_MANAGER_FILTERS: ManagerFilters = {
  name: '',
  email: '',
  role: '',
  status: '',
  city: '',
  registeredFrom: null,
  registeredTo: null,
  actionBy: '',
};

// ---- Table configuration -------------------------------------------
export const MANAGER_TABLE_COLUMNS: readonly string[] = [
  'select',
  'srNo',
  'name',
  'email',
  'contact',
  'city',
  'role',
  'status',
  'registeredDate',
  'actionBy',
  'actions',
];

export const MANAGER_LAST_SYNCED = 'Last synced 2 min ago';

// ---- Summary cards (values are derived from MANAGER_LIST) -------------
export interface ManagerSummaryMeta {
  readonly id: 'total' | ManagerStatus;
  readonly label: string;
  readonly icon: string;
  readonly tone: SummaryTone;
  /** Period change; omit to derive (Active shows its share of the total). */
  readonly change?: string;
  readonly trend: readonly number[];
}

export const MANAGER_SUMMARY_META: readonly ManagerSummaryMeta[] = [
  { id: 'total', label: 'Total Managers', icon: 'group', tone: 'primary', change: '+8', trend: [6, 10, 8, 14, 12, 18, 17] },
  { id: 'Active', label: 'Active', icon: 'how_to_reg', tone: 'success', trend: [5, 9, 7, 12, 11, 16, 15] },
  { id: 'Pending', label: 'Pending Approval', icon: 'hourglass_top', tone: 'warning', change: '+3', trend: [3, 6, 4, 8, 7, 11, 10] },
  { id: 'Inactive', label: 'Inactive', icon: 'person_off', tone: 'neutral', change: '-2', trend: [14, 12, 15, 9, 11, 7, 8] },
];

// ---- Manager records (fictional) -----------------------------------
const FEATURED_MANAGERS: readonly Manager[] = [
  { id: 'MGR-1125', name: 'Aarav Mehta', email: 'aarav.mehta@smm-demo.in', contact: '+91 98110 24567', city: 'New Delhi', role: 'Senior Manager', status: 'Active', registeredDate: '2026-11-28', actionBy: 'Anaytullah Rahmani' },
  { id: 'MGR-1124', name: 'Priya Sharma', email: 'priya.sharma@smm-demo.in', contact: '+91 99870 33451', city: 'Mumbai', role: 'Content Manager', status: 'Active', registeredDate: '2026-11-25', actionBy: 'Faizan Ali' },
  { id: 'MGR-1123', name: 'Rohan Verma', email: 'rohan.verma@smm-demo.in', contact: '+91 97420 18820', city: 'Bengaluru', role: 'Campaign Manager', status: 'Pending', registeredDate: '2026-11-21', actionBy: 'Anaytullah Rahmani' },
  { id: 'MGR-1122', name: 'Sneha Iyer', email: 'sneha.iyer@smm-demo.in', contact: '+91 94440 57213', city: 'Chennai', role: 'Community Manager', status: 'Active', registeredDate: '2026-11-18', actionBy: 'Ritika Das' },
  { id: 'MGR-1121', name: 'Kabir Khan', email: 'kabir.khan@smm-demo.in', contact: '+91 98300 64129', city: 'Kolkata', role: 'Social Media Manager', status: 'Inactive', registeredDate: '2026-11-14', actionBy: 'Faizan Ali' },
  { id: 'MGR-1120', name: 'Ananya Gupta', email: 'ananya.gupta@smm-demo.in', contact: '+91 96500 71845', city: 'Pune', role: 'Content Manager', status: 'Active', registeredDate: '2026-11-10', actionBy: 'Anaytullah Rahmani' },
  { id: 'MGR-1119', name: 'Vikram Singh', email: 'vikram.singh@smm-demo.in', contact: '+91 99280 13376', city: 'Jaipur', role: 'Campaign Manager', status: 'Active', registeredDate: '2026-11-06', actionBy: 'Ritika Das' },
  { id: 'MGR-1118', name: 'Neha Kapoor', email: 'neha.kapoor@smm-demo.in', contact: '+91 98480 29904', city: 'Hyderabad', role: 'Brand Manager', status: 'Pending', registeredDate: '2026-11-02', actionBy: 'Faizan Ali' },
  { id: 'MGR-1117', name: 'Arjun Nair', email: 'arjun.nair@smm-demo.in', contact: '+91 94470 85532', city: 'Kochi', role: 'Senior Manager', status: 'Active', registeredDate: '2026-10-29', actionBy: 'Anaytullah Rahmani' },
  { id: 'MGR-1116', name: 'Zoya Siddiqui', email: 'zoya.siddiqui@smm-demo.in', contact: '+91 91230 46678', city: 'Lucknow', role: 'Community Manager', status: 'Inactive', registeredDate: '2026-10-24', actionBy: 'Ritika Das' },
];

const FIRST_NAMES = [
  'Ishaan', 'Meera', 'Aditya', 'Kavya', 'Rahul', 'Sara', 'Dev', 'Tanvi', 'Farhan', 'Riya', 'Siddharth', 'Pooja', 'Yash',
  'Nisha', 'Imran', 'Diya', 'Karan', 'Aisha', 'Manav', 'Sana', 'Nikhil', 'Tara', 'Harsh', 'Alina', 'Varun',
];
const LAST_NAMES = [
  'Malhotra', 'Bose', 'Reddy', 'Joshi', 'Ansari', 'Chopra', 'Pillai', 'Saxena', 'Qureshi', 'Banerjee', 'Desai',
  'Menon', 'Rathore', 'Kulkarni', 'Hussain', 'Bhatt', 'Agarwal', 'Shetty', 'Mishra',
];
const GENERATED_COUNT = 115;
const DAY_MS = 86_400_000;
const GENERATED_START = Date.UTC(2026, 9, 21); // 21 Oct 2026

/** Deterministic status mix → 98 Active / 12 Pending / 15 Inactive overall. */
const generatedStatus = (index: number): ManagerStatus => {
  if (index % 11 === 5) return 'Pending';
  if (index % 9 === 3 || index === GENERATED_COUNT - 1) return 'Inactive';
  return 'Active';
};

const buildManager = (index: number): Manager => {
  const first = FIRST_NAMES[(index * 7) % FIRST_NAMES.length];
  const last = LAST_NAMES[(index * 3 + 1) % LAST_NAMES.length];
  const digits = String(1_000_000_000 + ((index * 7_919_311 + 3_457_201) % 899_999_999)).slice(1);
  return {
    id: `MGR-${1115 - index}`,
    name: `${first} ${last}`,
    email: `${first}.${last}${index}@smm-demo.in`.toLowerCase(),
    contact: `+91 9${digits.slice(0, 4)} ${digits.slice(4, 9)}`,
    city: MANAGER_CITIES[(index * 5 + 2) % MANAGER_CITIES.length],
    role: MANAGER_ROLES[(index * 4 + 1) % MANAGER_ROLES.length],
    status: generatedStatus(index),
    registeredDate: new Date(GENERATED_START - index * 3 * DAY_MS).toISOString().slice(0, 10),
    actionBy: ACTION_BY_USERS[index % ACTION_BY_USERS.length],
  };
};

export const MANAGER_LIST: readonly Manager[] = Object.freeze([
  ...FEATURED_MANAGERS,
  ...Array.from({ length: GENERATED_COUNT }, (_, index) => buildManager(index)),
]);
