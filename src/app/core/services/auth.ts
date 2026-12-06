import { computed, inject, Injectable, signal } from '@angular/core';
import { LocalStorage } from './local-storage';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly _storage = inject(LocalStorage);

  private readonly user = signal(
    this._storage.getLoggedInUser()
  );

  readonly currentUser = this.user.asReadonly();

  readonly isAuthenticated = computed(
    () => this.user() !== null
  );

  login(user: any, token: string): void {
    this._storage.setToken(token);
    this._storage.setLoggedInUser(user);
    this.user.set(user);
  }

  logout(): void {
    this._storage.clearAllSession();
    this.user.set(null);
  }
}