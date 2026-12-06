export type SummaryTone = 'primary' | 'success' | 'warning' | 'neutral';

export interface SummaryMetric {
  readonly id: string;
  readonly label: string;
  readonly value: number | string;
  readonly icon: string;
  readonly tone: SummaryTone;
  /** Short change text, e.g. "+8" or "78%". */
  readonly change?: string;
  /** Values for the sparkline. */
  readonly trend?: readonly number[];
}
