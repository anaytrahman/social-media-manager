import { DatePipe, DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Sort } from '@angular/material/sort';
import { ActionButtons } from '../../../shared/components/action-buttons/action-buttons';
import { FilterDrawer } from '../../../shared/components/filter-drawer/filter-drawer';
import { Breadcrumb, PageHeader } from '../../../shared/components/page-header/page-header';
import { PageState, Pagination } from '../../../shared/components/pagination/pagination';
import { StatusBadge } from '../../../shared/components/status-badge/status-badge';
import { SummaryCard } from '../../../shared/components/summary-card/summary-card';
import { SummaryMetric } from '../../../shared/components/summary-card/summary-card.model';
import { TableToolbar } from '../../../shared/components/table-toolbar/table-toolbar';
import { UserAvatar } from '../../../shared/components/user-avatar/user-avatar';
import { ROUTE_PATHS } from '../../../shared/constants/app.constants';
import {
  DATE_FORMATS,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
} from '../../../shared/constants/common.constants';
import {
  EMPTY_MANAGER_FILTERS,
  MANAGER_FILTER_OPTIONS,
  MANAGER_LAST_SYNCED,
  MANAGER_LIST,
  MANAGER_SUMMARY_META,
  MANAGER_TABLE_COLUMNS,
} from '../../../shared/constants/manager.constants';
import {
  MATERIAL_BUTTON_IMPORTS,
  MATERIAL_FORM_IMPORTS,
  MATERIAL_TABLE_IMPORTS,
} from '../../../shared/material/material.imports';
import { Manager, ManagerAction, ManagerFilters, ManagerSortKey } from './manager.model';
import { AlertMessagePopup } from '../../../shared/components/alert-message-popup/alert-message-popup';
import { AlertService } from '../../../core/services/alert';

const toIsoDate = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

@Component({
  selector: 'smm-manager-list',
  imports: [
    DatePipe,
    DecimalPipe,
    ReactiveFormsModule,
    ...MATERIAL_BUTTON_IMPORTS,
    ...MATERIAL_FORM_IMPORTS,
    ...MATERIAL_TABLE_IMPORTS,
    PageHeader,
    //SummaryCard,
    TableToolbar,
    StatusBadge,
    UserAvatar,
   // ActionButtons,
    Pagination,
    //FilterDrawer,
  ],
  templateUrl: './manager-list.html',
  styleUrl: './manager-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManagerList {
  readonly breadcrumbs: readonly Breadcrumb[] = [
    { label: 'Home', route: ROUTE_PATHS.dashboard },
    { label: 'Managers' },
    { label: 'Manager List' },
  ];
  readonly lastSynced = MANAGER_LAST_SYNCED;
  readonly columns = MANAGER_TABLE_COLUMNS;
  readonly options = MANAGER_FILTER_OPTIONS;
  readonly pageSizeOptions = PAGE_SIZE_OPTIONS;
  readonly dateFormat = DATE_FORMATS.display;

  readonly itemLabel = signal([]);

  /** Dropdown filters rendered with one template block. */
  readonly selectFilters = [
    { key: 'role', label: 'Role', items: MANAGER_FILTER_OPTIONS.roles, all: 'All roles' },
    { key: 'status', label: 'Status', items: MANAGER_FILTER_OPTIONS.statuses, all: 'All statuses' },
    { key: 'city', label: 'City', items: MANAGER_FILTER_OPTIONS.cities, all: 'All cities' },
  ] as const;

  // ---- State (replace MANAGER_LIST with the API response later) ----------
  readonly managers = signal<readonly Manager[]>(MANAGER_LIST);
  readonly searchText = signal('');
  readonly appliedFilters = signal<ManagerFilters>(EMPTY_MANAGER_FILTERS);
  readonly sort = signal<Sort>({ active: 'registeredDate', direction: 'desc' });
  readonly pageSize = signal(DEFAULT_PAGE_SIZE);
  /** Resets to the first page whenever search, filters or page size change. */
  readonly pageIndex = linkedSignal(() => {
    this.searchText();
    this.appliedFilters();
    this.pageSize();
    return 0;
  });
  readonly selectedIds = signal<ReadonlySet<string>>(new Set());
  readonly filterDrawerOpen = signal(false);

  readonly filterForm = inject(NonNullableFormBuilder).group({
    name: [''],
    email: [''],
    role: [''],
    status: [''],
    city: [''],
    registeredFrom: [null as Date | null],
    registeredTo: [null as Date | null],
    actionBy: [''],
  });

  // ---- Derived state -------------------------------------------------------
  readonly summaryCards = computed<SummaryMetric[]>(() => {
    const list = this.managers();
    const countByStatus = (status: string) => list.filter((m) => m.status === status).length;
    return MANAGER_SUMMARY_META.map((meta) => {
      const value = meta.id === 'total' ? list.length : countByStatus(meta.id);
      const change = meta.change ?? `${list.length ? Math.round((value / list.length) * 100) : 0}%`;
      return { ...meta, value, change };
    });
  });

  readonly filteredManagers = computed(() => {
    const term = this.searchText().trim().toLowerCase();
    const f = this.appliedFilters();
    const from = f.registeredFrom ? toIsoDate(f.registeredFrom) : '';
    const to = f.registeredTo ? toIsoDate(f.registeredTo) : '';
    const includes = (value: string, query: string) =>
      value.toLowerCase().includes(query.trim().toLowerCase());

    return this.managers().filter(
      (m) =>
        (!term ||
          [m.name, m.email, m.id, m.contact, m.city, m.role].some((value) =>
            value.toLowerCase().includes(term),
          )) &&
        (!f.name || includes(m.name, f.name)) &&
        (!f.email || includes(m.email, f.email)) &&
        (!f.role || m.role === f.role) &&
        (!f.status || m.status === f.status) &&
        (!f.city || m.city === f.city) &&
        (!f.actionBy || m.actionBy === f.actionBy) &&
        (!from || m.registeredDate >= from) &&
        (!to || m.registeredDate <= to),
    );
  });

  readonly sortedManagers = computed(() => {
    const { active, direction } = this.sort();
    const list = this.filteredManagers();
    if (!direction) {
      return list;
    }
    const key = (active === 'srNo' ? 'id' : active) as ManagerSortKey;
    const factor = direction === 'asc' ? 1 : -1;
    return [...list].sort(
      (a, b) => a[key].localeCompare(b[key], undefined, { numeric: true }) * factor,
    );
  });

  readonly pageOffset = computed(() => this.pageIndex() * this.pageSize());
  readonly pagedManagers = computed(() =>
    this.sortedManagers().slice(this.pageOffset(), this.pageOffset() + this.pageSize()),
  );

  readonly appliedFilterCount = computed(
    () =>
      Object.values(this.appliedFilters()).filter((value) => value !== '' && value !== null).length,
  );
  readonly selectedCount = computed(() => this.selectedIds().size);
  private readonly selectedOnPage = computed(
    () => this.pagedManagers().filter((m) => this.selectedIds().has(m.id)).length,
  );
  readonly allPageSelected = computed(
    () => this.pagedManagers().length > 0 && this.selectedOnPage() === this.pagedManagers().length,
  );
  readonly somePageSelected = computed(() => this.selectedOnPage() > 0 && !this.allPageSelected());

  // ---- Selection -----------------------------------------------------------
  toggleRow(id: string): void {
    this.selectedIds.update((ids) => {
      const next = new Set(ids);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  togglePageSelection(): void {
    const selectAll = !this.allPageSelected();
    this.selectedIds.update((ids) => {
      const next = new Set(ids);
      this.pagedManagers().forEach((m) => (selectAll ? next.add(m.id) : next.delete(m.id)));
      return next;
    });
  }

  clearSelection(): void {
    this.selectedIds.set(new Set());
  }

  // ---- Table events --------------------------------------------------------
  onPageChange({ pageIndex, pageSize }: PageState): void {
    this.pageSize.set(pageSize);
    this.pageIndex.set(pageIndex);
  }

  refresh(): void {
    // Swap for an API reload later; for now, restore the default view.
    this.searchText.set('');
    this.appliedFilters.set(EMPTY_MANAGER_FILTERS);
    this.sort.set({ active: 'registeredDate', direction: 'desc' });
    this.clearSelection();
  }

  // ---- Filters ---------------------------------------------------------------
  openFilters(): void {
    this.filterForm.reset(this.appliedFilters());
    this.filterDrawerOpen.set(true);
  }

  applyFilters(): void {
    this.appliedFilters.set(this.filterForm.getRawValue());
    this.filterDrawerOpen.set(false);
  }

  resetFilters(): void {
    this.filterForm.reset(EMPTY_MANAGER_FILTERS);
    this.appliedFilters.set(EMPTY_MANAGER_FILTERS);
  }

  private _alertMsg = inject(AlertService);
  viewDetails() {
    debugger;
    this._alertMsg.sucessMessage('View Clicked');
  }
  editDetails() {
    this._alertMsg.errorMessage('Action Failed');
  }
  deleteDetails() {}

  /** Hook for Add / Export / View / Edit / Delete / bulk actions — intentionally not implemented yet. */
  onAction(_action: ManagerAction, _manager?: Manager): void {}
}
