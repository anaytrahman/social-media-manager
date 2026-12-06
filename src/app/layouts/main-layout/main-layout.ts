import { BreakpointObserver } from '@angular/cdk/layout';
import { ChangeDetectionStrategy, Component, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { map } from 'rxjs';
import { BREAKPOINT_QUERIES } from '../../shared/constants/app.constants';
import { Footer } from '../footer/footer/footer';
import { Header } from '../header/header/header';
import { NavSidebar } from '../sidebar/nav-sidebar/nav-sidebar';

@Component({
  selector: 'smm-main-layout',
  imports: [RouterOutlet, Header, NavSidebar, Footer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'smm-app' },
})
export class MainLayout {
  private readonly breakpoints = inject(BreakpointObserver);

  readonly isMobile = this.matches(BREAKPOINT_QUERIES.mobile);
  private readonly isTablet = this.matches(BREAKPOINT_QUERIES.tablet);

  /** Desktop: expanded by default. Tablet: icon-only by default. Resets when the breakpoint changes. */
  readonly collapsed = linkedSignal(() => this.isTablet() && !this.isMobile());
  /** Mobile overlay navigation; closes whenever the breakpoint changes. */
  readonly mobileOpen = linkedSignal({ source: this.isMobile, computation: () => false });

  toggleSidebar(): void {
    if (this.isMobile()) {
      this.mobileOpen.update((open) => !open);
    } else {
      this.collapsed.update((collapsed) => !collapsed);
    }
  }

  closeMobileNav(): void {
    this.mobileOpen.set(false);
  }

  private matches(query: string) {
    return toSignal(this.breakpoints.observe(query).pipe(map((state) => state.matches)), {
      initialValue: this.breakpoints.isMatched(query),
    });
  }
}
