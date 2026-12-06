import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, linkedSignal, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { APP_INFO } from '../../../shared/constants/app.constants';
import { NAV_ITEMS, NavItem, SIDEBAR_FOOTER } from '../../../shared/constants/navigation.constants';
import { MATERIAL_BUTTON_IMPORTS } from '../../../shared/material/material.imports';

@Component({
  selector: 'smm-nav-sidebar',
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet, ...MATERIAL_BUTTON_IMPORTS],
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

  readonly items = NAV_ITEMS;
  readonly footer = SIDEBAR_FOOTER;
  readonly version = APP_INFO.version;

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** Parent group that contains the active route. */
  readonly activeParentId = computed(() => {
    const url = this.currentUrl();
    return this.items.find((item) => item.children?.some((child) => child.route && url.startsWith(child.route)))?.id ?? null;
  });

  /** Open groups; the active parent is always added on navigation, user toggles are kept. */
  readonly openGroups = linkedSignal<string | null, ReadonlySet<string>>({
    source: this.activeParentId,
    computation: (activeId, previous) => {
      const groups = new Set(previous?.value ?? []);
      if (activeId) groups.add(activeId);
      return groups;
    },
  });

  toggleGroup(item: NavItem): void {
    if (this.collapsed()) {
      this.collapseToggle.emit();
      this.openGroups.update((groups) => new Set(groups).add(item.id));
      return;
    }
    this.openGroups.update((groups) => {
      const next = new Set(groups);
      if (!next.delete(item.id)) next.add(item.id);
      return next;
    });
  }
}
