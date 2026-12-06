export interface ChartSeries {
  readonly label: string;
  readonly data: readonly number[];
}

export interface ContentPerformance {
  readonly labels: readonly string[];
  readonly published: ChartSeries;
  readonly engagement: ChartSeries;
}

export interface PlatformShare {
  readonly platform: string;
  /** Percentage share. */
  readonly value: number;
  readonly accounts: number;
}

export interface RecentActivity {
  readonly id: string;
  readonly user: string;
  readonly activity: string;
  readonly module: string;
  /** ISO date-time. */
  readonly dateTime: string;
  readonly status: 'Success' | 'Pending' | 'Scheduled' | 'Failed';
}
