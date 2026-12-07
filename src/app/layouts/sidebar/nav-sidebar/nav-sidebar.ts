import { ChangeDetectionStrategy, Component, DestroyRef, inject, input, output, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { APP_INFO } from '../../../shared/constants/app.constants';
import { MATERIAL_BUTTON_IMPORTS } from '../../../shared/material/material.imports';

@Component({
  selector: 'smm-nav-sidebar',
  imports: [RouterLink, RouterLinkActive, ...MATERIAL_BUTTON_IMPORTS],
  templateUrl: './nav-sidebar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'smm-sidebar',
    '[class.is-collapsed]': 'collapsed()',
    '[class.is-mobile]': 'mobile()',
    '[class.is-open]': 'mobileOpen()',
    '[attr.aria-hidden]': 'mobile() && !mobileOpen() ? true : null',
  },
})
export class NavSidebar {
  private readonly router = inject(Router);

  readonly collapsed = input(false);
  readonly mobile = input(false);
  readonly mobileOpen = input(false);

  readonly collapseToggle = output<void>();
  readonly navigate = output<void>();

  readonly version = APP_INFO.version;

  /** Parent group that contains the current route (used for parent highlighting). */
  readonly activeParentId = signal<string | null>(null);

  /** Groups whose submenu is open. Groups the user opened stay open during navigation. */
  readonly openGroups = signal<ReadonlySet<string>>(new Set());

  constructor() {
    // Direct URL entry / page refresh.
    this.syncWithUrl(this.router.url);

    // Every completed navigation afterwards.
    const subscription = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.syncWithUrl(event.urlAfterRedirects);
      }
    });
    inject(DestroyRef).onDestroy(() => subscription.unsubscribe());
  }

  /** A group's submenu is visible only when it is open and the sidebar is expanded. */
  isOpen(groupId: string): boolean {
    return !this.collapsed() && this.openGroups().has(groupId);
  }

  /** Parent menu click: expands the sidebar if collapsed, otherwise toggles the group. */
  toggleGroup(groupId: string): void {
    if (this.collapsed()) {
      this.collapseToggle.emit();
      this.openGroup(groupId);
      return;
    }

    if (this.isOpen(groupId)) {
      this.closeGroup(groupId);
    } else {
      this.openGroup(groupId);
    }
  }

  /**
   * Returns the parent group of a submenu route.
   * Add one line here whenever a submenu item gets a real route.
   */
  private getParentId(url: string): string | null {
    if (url.startsWith('/admin/users')) return 'admins';
    if (url.startsWith('/admin/admin-list')) return 'admins';
    if (url.startsWith('/admin/manager-list')) return 'managers';
    return null;
  }

  /** Highlights the active parent and auto-opens it when the active parent changes. */
  private syncWithUrl(url: string): void {
    const parentId = this.getParentId(url);
    if (parentId === this.activeParentId()) return;

    this.activeParentId.set(parentId);
    if (parentId) this.openGroup(parentId);
  }

  private openGroup(groupId: string): void {
    this.openGroups.update((groups) => new Set(groups).add(groupId));
  }

  private closeGroup(groupId: string): void {
    this.openGroups.update((groups) => {
      const next = new Set(groups);
      next.delete(groupId);
      return next;
    });
  }
}