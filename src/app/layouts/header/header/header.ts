import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { UserAvatar } from '../../../shared/components/user-avatar/user-avatar';
import { APP_INFO, ROUTE_PATHS } from '../../../shared/constants/app.constants';
import { NOTIFICATION_COUNT, PROFILE_MENU, ProfileAction } from '../../../shared/constants/auth.constants';
import { MATERIAL_BUTTON_IMPORTS, MATERIAL_NAVIGATION_IMPORTS } from '../../../shared/material/material.imports';

@Component({
  selector: 'smm-header',
  imports: [...MATERIAL_BUTTON_IMPORTS, ...MATERIAL_NAVIGATION_IMPORTS, UserAvatar],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'smm-header' },
})
export class Header {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  /** Shows the hamburger (mobile). */
  readonly showMenuButton = input(false);
  readonly menuToggle = output<void>();

  readonly user = this.auth.currentUser;
  readonly app = APP_INFO;
  readonly profileMenu = PROFILE_MENU;
  readonly notificationCount = NOTIFICATION_COUNT;

  onMenuAction(action: ProfileAction): void {
    if (action === 'logout') {
      this.auth.logout();
      this.router.navigateByUrl(ROUTE_PATHS.login);
    }
  }
}
