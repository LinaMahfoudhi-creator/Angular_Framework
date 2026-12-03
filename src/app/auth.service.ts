import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import { Credentials } from './credentials';

const LOGIN_URL = 'https://apilb.tridevs.net/api/Users/login';
const TOKEN_KEY = 'token';
export interface LoginResponse {
  id: string; // le token
  ttl: number;
  created: string;
  userId: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  // localStorage n'existe pas côté serveur (SSR / prerender)
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private tokenSignal = signal<string | null>(
    this.isBrowser ? localStorage.getItem(TOKEN_KEY) : null,
  );
  readonly token = this.tokenSignal.asReadonly();
  readonly isLoggedIn = computed(() => this.tokenSignal() !== null);

  login(credentials: Credentials) {
    return this.http.post<LoginResponse>(LOGIN_URL, credentials).pipe(
      tap((response) => {
        if (this.isBrowser) localStorage.setItem(TOKEN_KEY, response.id);
        this.tokenSignal.set(response.id);
      }),
    );
  }

  logout() {
    if (this.isBrowser) localStorage.removeItem(TOKEN_KEY);
    this.tokenSignal.set(null);
  }

  getToken(): string | null {
  return this.tokenSignal();
}
}