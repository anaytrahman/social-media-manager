import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { STATUS_TONES, StatusTone } from '../../constants/common.constants';

/** Soft status pill with a leading dot. Tone is derived from the status label. */
@Component({
  selector: 'smm-status-badge',
  template: `{{ status() }}`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
})
export class StatusBadge {
  readonly status = input.required<string>();
  /** Optional explicit tone; otherwise looked up in STATUS_TONES. */
  readonly tone = input<StatusTone>();

  readonly hostClass = computed(
    () => `smm-status-badge smm-status-badge--${this.tone() ?? STATUS_TONES[this.status()] ?? 'neutral'}`,
  );
}
