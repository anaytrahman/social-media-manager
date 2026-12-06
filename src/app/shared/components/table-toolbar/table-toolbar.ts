import { ChangeDetectionStrategy, Component, ElementRef, input, model, output, viewChild } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MATERIAL_BUTTON_IMPORTS } from '../../material/material.imports';

/**
 * Listing toolbar: search (Ctrl/⌘ + K), filter button with active count, refresh,
 * and projected right-side actions (Export, Add …).
 */
@Component({
  selector: 'smm-table-toolbar',
  imports: [...MATERIAL_BUTTON_IMPORTS, MatFormFieldModule, MatInputModule],
  templateUrl: './table-toolbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'smm-table-toolbar',
    '(document:keydown.control.k)': 'focusSearch($event)',
    '(document:keydown.meta.k)': 'focusSearch($event)',
  },
})
export class TableToolbar {
  readonly search = model('');
  readonly searchPlaceholder = input('Search...');
  readonly filterCount = input(0);
  readonly filterActive = input(false);

  readonly filterClick = output<void>();
  readonly refreshClick = output<void>();

  private readonly searchInput = viewChild.required<ElementRef<HTMLInputElement>>('searchInput');

  focusSearch(event: Event): void {
    event.preventDefault();
    this.searchInput().nativeElement.focus();
  }
}
