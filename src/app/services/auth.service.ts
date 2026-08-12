import { Injectable, signal } from '@angular/core';

const AUTH_KEY = 'isAuthenticated';
const USER_KEY = 'username';
const REMEMBER_KEY = 'rememberedUser';
const USERS_KEY = 'registeredUsers';
const PROFILE_KEY = 'profile';

interface RegisteredUser {
  name: string;
  email: string;
  username: string;
  password: string;
}

/**
 * Dummy authentication backed by localStorage.
 * Credentials: user / user@123 (plus any accounts created via register()).
 * Swap `login()` internals with a real API call when a backend arrives.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly isAuth = signal<boolean>(this.readAuth());
  readonly username = signal<string>(this.readUser());

  private readAuth(): boolean {
    try {
      return localStorage.getItem(AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  }

  private readUser(): string {
    try {
      return localStorage.getItem(USER_KEY) ?? 'User';
    } catch {
      return 'User';
    }
  }

  login(username: string, password: string, remember = true): boolean {
    const knownUser = username === 'user' && password === 'user@123';
    const registeredUser = this.readUsers().some(
      (u) => u.username === username && u.password === password
    );
    if (knownUser || registeredUser) {
      localStorage.setItem(AUTH_KEY, 'true');
      localStorage.setItem(USER_KEY, username);
      if (remember) {
        localStorage.setItem(REMEMBER_KEY, username);
      } else {
        localStorage.removeItem(REMEMBER_KEY);
      }
      this.isAuth.set(true);
      this.username.set(username);
      return true;
    }
    return false;
  }

  register(name: string, email: string, username: string, password: string): boolean {
    const users = this.readUsers();
    if (username === 'user' || users.some((u) => u.username === username)) {
      return false;
    }
    users.push({ name, email, username, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(PROFILE_KEY, JSON.stringify({ name, username, email }));
    return this.login(username, password, true);
  }

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(USER_KEY);
    this.isAuth.set(false);
  }

  isAuthenticated(): boolean {
    return this.isAuth();
  }

  getCurrentUser(): string {
    return this.username();
  }

  rememberedUser(): string {
    try {
      return localStorage.getItem(REMEMBER_KEY) ?? '';
    } catch {
      return '';
    }
  }

  private readUsers(): RegisteredUser[] {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
