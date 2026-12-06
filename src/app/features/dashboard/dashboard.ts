import { DatePipe } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import {
  ArcElement,
  CategoryScale,
  Chart,
  DoughnutController,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Breadcrumb, PageHeader } from '../../shared/components/page-header/page-header';
import { StatusBadge } from '../../shared/components/status-badge/status-badge';
import { SummaryCard } from '../../shared/components/summary-card/summary-card';
import { UserAvatar } from '../../shared/components/user-avatar/user-avatar';
import { ROUTE_PATHS } from '../../shared/constants/app.constants';
import { DATE_FORMATS } from '../../shared/constants/common.constants';
import {
  CONTENT_PERFORMANCE,
  DASHBOARD_SUMMARY,
  DASHBOARD_WELCOME,
  DATE_RANGE_OPTIONS,
  DEFAULT_DATE_RANGE,
  PLATFORM_DISTRIBUTION,
  RECENT_ACTIVITY,
  RECENT_ACTIVITY_COLUMNS,
} from '../../shared/constants/dashboard.constants';
import { MATERIAL_BUTTON_IMPORTS } from '../../shared/material/material.imports';

Chart.register(
  LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler,
  DoughnutController, ArcElement, Tooltip, Legend,
);

@Component({
  selector: 'smm-dashboard',
  imports: [
    DatePipe, MatTableModule, MatFormFieldModule, MatSelectModule, ...MATERIAL_BUTTON_IMPORTS,
    PageHeader, SummaryCard, StatusBadge, UserAvatar,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  readonly breadcrumbs: readonly Breadcrumb[] = [{ label: 'Home', route: ROUTE_PATHS.dashboard }, { label: 'Dashboard' }];
  readonly welcome = DASHBOARD_WELCOME;
  readonly summary = DASHBOARD_SUMMARY;
  readonly dateRanges = DATE_RANGE_OPTIONS;
  readonly selectedRange = signal(DEFAULT_DATE_RANGE);
  readonly platforms = PLATFORM_DISTRIBUTION;
  readonly performance = CONTENT_PERFORMANCE;
  readonly activity = RECENT_ACTIVITY;
  readonly activityColumns = RECENT_ACTIVITY_COLUMNS;
  readonly dateTimeFormat = DATE_FORMATS.dateTime;

  readonly totalAccounts = computed(() => this.platforms.reduce((sum, p) => sum + p.accounts, 0));

  private readonly performanceCanvas = viewChild.required<ElementRef<HTMLCanvasElement>>('performanceChart');
  private readonly platformCanvas = viewChild.required<ElementRef<HTMLCanvasElement>>('platformChart');
  private charts: Chart[] = [];

  constructor() {
    afterNextRender(() => this.renderCharts());
    inject(DestroyRef).onDestroy(() => this.charts.forEach((chart) => chart.destroy()));
  }

  refresh(): void {
    this.charts.forEach((chart) => {
      chart.reset();
      chart.update();
    });
  }

  private renderCharts(): void {
    const styles = getComputedStyle(document.documentElement);
    const token = (name: string) => styles.getPropertyValue(`--smm-${name}`).trim();
    const palette = [1, 2, 3, 4, 5].map((i) => token(`chart-${i}`));
    const textColor = token('text-secondary');
    const gridColor = token('border');

    Chart.defaults.font.family = token('font-family');
    Chart.defaults.font.size = 12;
    Chart.defaults.color = textColor;

    this.charts = [
      new Chart(this.performanceCanvas().nativeElement, {
        type: 'line',
        data: {
          labels: [...this.performance.labels],
          datasets: [
            {
              label: this.performance.published.label,
              data: [...this.performance.published.data],
              borderColor: palette[0],
              backgroundColor: `${palette[0]}1f`,
              fill: true,
              tension: 0.4,
              pointRadius: 3,
              yAxisID: 'y',
            },
            {
              label: this.performance.engagement.label,
              data: [...this.performance.engagement.data],
              borderColor: palette[1],
              borderDash: [5, 4],
              tension: 0.4,
              pointRadius: 3,
              yAxisID: 'y1',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false }, border: { color: gridColor } },
            y: { grid: { color: gridColor }, border: { display: false }, beginAtZero: true },
            y1: { position: 'right', grid: { display: false }, border: { display: false }, beginAtZero: true },
          },
        },
      }),
      new Chart(this.platformCanvas().nativeElement, {
        type: 'doughnut',
        data: {
          labels: this.platforms.map((p) => p.platform),
          datasets: [{ data: this.platforms.map((p) => p.value), backgroundColor: palette, borderWidth: 2, borderColor: '#fff' }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '68%',
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` } } },
        },
      }),
    ];
  }
}
