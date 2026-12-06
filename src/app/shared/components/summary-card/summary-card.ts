import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { SummaryMetric } from './summary-card.model';

const SPARK_WIDTH = 72;
const SPARK_HEIGHT = 26;
const SPARK_PADDING = 3;

@Component({
  selector: 'smm-summary-card',
  imports: [MatIconModule],
  templateUrl: './summary-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"smm-summary-card smm-summary-card--" + metric().tone' },
})
export class SummaryCard {
  readonly metric = input.required<SummaryMetric>();

  /** SVG polyline points for the sparkline. */
  readonly sparkline = computed(() => {
    const trend = this.metric().trend;
    if (!trend || trend.length < 2) {
      return '';
    }
    const min = Math.min(...trend);
    const range = Math.max(...trend) - min || 1;
    const step = SPARK_WIDTH / (trend.length - 1);
    const usable = SPARK_HEIGHT - SPARK_PADDING * 2;
    return trend
      .map((value, i) => `${(i * step).toFixed(1)},${(SPARK_PADDING + usable - ((value - min) / range) * usable).toFixed(1)}`)
      .join(' ');
  });
}
