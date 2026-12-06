export type StatusTone = 'success' | 'warning' | 'neutral' | 'danger' | 'info';

export interface SelectOption<T = string> {
  readonly value: T;
  readonly label: string;
}

export const PAGE_SIZE_OPTIONS: readonly number[] = [5, 10, 25, 50];
export const DEFAULT_PAGE_SIZE = 10;

/** Maps any status label used in the app to a badge tone. */
export const STATUS_TONES: Readonly<Record<string, StatusTone>> = {
  Active: 'success',
  Pending: 'warning',
  Inactive: 'neutral',
  Success: 'success',
  Scheduled: 'info',
  Failed: 'danger',
};

export const DATE_FORMATS = {
  display: 'dd MMM yyyy',
  dateTime: 'dd MMM yyyy, hh:mm a',
} as const;

export const VALIDATION_MESSAGES = {
  required: (field: string) => `${field} is required.`,
  email: 'Enter a valid email address.',
  invalidCredentials: 'Invalid email or password. Use the demo credentials below.',
} as const;

export const toSelectOptions = (values: readonly string[]): SelectOption[] =>
  values.map((value) => ({ value, label: value }));
