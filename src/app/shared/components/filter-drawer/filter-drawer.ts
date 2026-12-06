import { A11yModule } from '@angular/cdk/a11y';
import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { MATERIAL_BUTTON_IMPORTS } from '../../material/material.imports';

let nextId = 0;

/**
 * Reusable right-side filter drawer shell. Project any form as content;
 * the host decides what Apply / Reset do.
 */
@Component({
  selector: 'smm-filter-drawer',
  imports: [...MATERIAL_BUTTON_IMPORTS, A11yModule],
  templateUrl: './filter-drawer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'open() && close()' },
})
export class FilterDrawer {
  readonly open = model(false);
  readonly title = input('Filters');
  readonly subtitle = input<string>();

  readonly apply = output<void>();
  readonly reset = output<void>();

  readonly titleId = `smm-filter-drawer-title-${nextId++}`;

  close(): void {
    this.open.set(false);
  }
}
