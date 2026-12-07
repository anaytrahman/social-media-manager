import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    title: 'Login · Social Media Manager',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'signup',
    canActivate: [guestGuard],
    title: 'Sign Up · Social Media Manager',
    loadComponent: () => import('./features/auth/signup-user/signup-user').then((m) => m.SignupUser),
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./layouts/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      {
        path: 'dashboard',
        title: 'Dashboard · Social Media Manager',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'manager-list',
        title: 'Manager List · Social Media Manager',
        loadComponent: () =>
          import('./features/managers/manager-list/manager-list').then((m) => m.ManagerList),
      },
      {
        path: 'users',
        title: 'User List · Social Media Manager',
        loadComponent: () =>
          import('./features/admin/user-list/user-list').then((m) => m.UserList),
      },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    ],
  },
  { path: '', pathMatch: 'full', redirectTo: 'admin/dashboard' },
  { path: '**', redirectTo: 'admin/dashboard' },
];
