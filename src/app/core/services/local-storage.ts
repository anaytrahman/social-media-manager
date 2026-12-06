import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorage {

  private readonly TOKEN_KEY = 'token';
  private readonly USER_KEY = 'user';

  /** Set token */
  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  /** Get token */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /** Remove token */
  destroyToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  /** Set logged-in user */
  setLoggedInUser(user: any): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  /** Get logged-in user */
  getLoggedInUser(): any {
    return JSON.parse(localStorage.getItem(this.USER_KEY) ?? 'null');
  }

  /** Remove logged-in user */
  destroyLoggedInUser(): void {
    localStorage.removeItem(this.USER_KEY);
  }

  /** Clear login session */
  clearAllSession(): void {
    this.destroyToken();
    this.destroyLoggedInUser();
  }
}