import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ROUTE_PATHS } from '../../shared/constants/app.constants';
import { AuthService } from '../services/auth';

/** Protects authenticated routes. */
export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  return inject(AuthService).isAuthenticated() || router.parseUrl(ROUTE_PATHS.login);
};

/** Keeps signed-in users away from the login page. */
export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);
  return !inject(AuthService).isAuthenticated() || router.parseUrl(ROUTE_PATHS.dashboard);
};
