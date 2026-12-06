export type ManagerStatus = 'Active' | 'Pending' | 'Inactive';

export interface Manager {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly contact: string;
  readonly city: string;
  readonly role: string;
  readonly status: ManagerStatus;
  /** ISO date (yyyy-MM-dd). */
  readonly registeredDate: string;
  readonly actionBy: string;
}

export interface ManagerFilters {
  readonly name: string;
  readonly email: string;
  readonly role: string;
  readonly status: string;
  readonly city: string;
  readonly registeredFrom: Date | null;
  readonly registeredTo: Date | null;
  readonly actionBy: string;
}

export type ManagerSortKey = Exclude<keyof Manager, 'contact'>;

export type ManagerAction = 'view' | 'edit' | 'delete' | 'add' | 'export' | 'bulk';
