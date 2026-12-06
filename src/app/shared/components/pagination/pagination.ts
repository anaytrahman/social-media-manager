import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '../../constants/common.constants';
import { MATERIAL_BUTTON_IMPORTS } from '../../material/material.imports';

export interface PageState {
  /** Zero-based. */
  readonly pageIndex: number;
  readonly pageSize: number;
}

type PageToken = number | 'gap-start' | 'gap-end';

const VISIBLE_PAGES = 5;

/** Numbered pagination (Material's paginator has no page numbers). */
@Component({
  selector: 'smm-pagination',
  imports: [...MATERIAL_BUTTON_IMPORTS, MatFormFieldModule, MatSelectModule],
  templateUrl: './pagination.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'smm-pagination' },
})
export class Pagination {
  readonly length = input.required<number>();
  readonly pageIndex = input(0);
  readonly pageSize = input(DEFAULT_PAGE_SIZE);
  readonly pageSizeOptions = input<readonly number[]>(PAGE_SIZE_OPTIONS);
  /** Plural noun for the summary text, e.g. "managers". */
  readonly itemLabel = input('items');

  readonly pageChange = output<PageState>();

  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.length() / this.pageSize())));
  readonly rangeStart = computed(() => (this.length() ? this.pageIndex() * this.pageSize() + 1 : 0));
  readonly rangeEnd = computed(() => Math.min(this.length(), (this.pageIndex() + 1) * this.pageSize()));
  readonly isFirst = computed(() => this.pageIndex() === 0);
  readonly isLast = computed(() => this.pageIndex() >= this.totalPages() - 1);

  /** e.g. 1 2 3 4 5 … 13  /  1 … 5 6 7 8 9 … 13 */
  readonly pages = computed<PageToken[]>(() => {
    const total = this.totalPages();
    if (total <= VISIBLE_PAGES + 2) {
      return Array.from({ length: total }, (_, i) => i);
    }
    const half = Math.floor(VISIBLE_PAGES / 2);
    const start = Math.min(Math.max(this.pageIndex() - half, 0), total - VISIBLE_PAGES);
    const window = Array.from({ length: VISIBLE_PAGES }, (_, i) => start + i);
    const tokens: PageToken[] = [];
    if (start > 0) tokens.push(0, ...(start > 1 ? (['gap-start'] as const) : []));
    tokens.push(...window);
    const end = start + VISIBLE_PAGES - 1;
    if (end < total - 1) tokens.push(...(end < total - 2 ? (['gap-end'] as const) : []), total - 1);
    return tokens;
  });

  goTo(pageIndex: number): void {
    const target = Math.min(Math.max(pageIndex, 0), this.totalPages() - 1);
    if (target !== this.pageIndex()) {
      this.pageChange.emit({ pageIndex: target, pageSize: this.pageSize() });
    }
  }

  changePageSize(pageSize: number): void {
    this.pageChange.emit({ pageIndex: 0, pageSize });
  }

  isPageNumber(token: PageToken): token is number {
    return typeof token === 'number';
  }
}
