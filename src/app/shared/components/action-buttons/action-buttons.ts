import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MATERIAL_BUTTON_IMPORTS } from '../../material/material.imports';

/** Row actions: View · Edit · Delete. */
@Component({
  selector: 'smm-action-buttons',
  imports: [...MATERIAL_BUTTON_IMPORTS],
  templateUrl: './action-buttons.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'smm-action-buttons' },
})
export class ActionButtons {
  /** Used in accessible labels, e.g. "View Aarav Mehta". */
  readonly itemLabel = input.required<string>();

  readonly view = output<void>();
  readonly edit = output<void>();
  readonly delete = output<void>();
}
