import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AppState } from '../store';
import * as AuthActions from '../store/auth/auth.actions';
import { selectAuthUser } from '../store/auth/auth.selectors';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private store = inject(Store<AppState>);
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'user_data';

  private userSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public user$ = this.store.select(selectAuthUser);

  constructor() {
    // Initialize store with user from storage
    const user = this.getUserFromStorage();
    if (user) {
      this.store.dispatch(AuthActions.setUser({ user }));
    }
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/login', { email, password }).pipe(
      tap(response => {
        this.setToken(response.token);
        this.setUser(response.user);
        this.userSubject.next(response.user);
        this.store.dispatch(AuthActions.loginSuccess({ user: response.user, token: response.token }));
      })
    );
  }

  signup(userData: { name: string; email: string; password: string; phone?: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/signup', userData).pipe(
      tap(response => {
        this.setToken(response.token);
        this.setUser(response.user);
        this.userSubject.next(response.user);
        this.store.dispatch(AuthActions.loginSuccess({ user: response.user, token: response.token }));
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.userSubject.next(null);
    this.store.dispatch(AuthActions.logout());
    this.router.navigate(['/home']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getCurrentUser(): User | null {
    return this.userSubject.value;
  }

  private setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  private setUser(user: User): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  private getUserFromStorage(): User | null {
    const userData = localStorage.getItem(this.USER_KEY);
    return userData ? JSON.parse(userData) : null;
  }
}
