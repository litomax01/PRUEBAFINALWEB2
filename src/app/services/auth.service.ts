import { Injectable } from '@angular/core';
import { BehaviorSubject, map, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface User { id?: number; name?: string; email: string; password: string; }
const API = 'http://localhost:3000';
const SESSION_KEY = 'session_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _loggedIn$ = new BehaviorSubject<boolean>(!!localStorage.getItem(SESSION_KEY));
  private _currentUser$ = new BehaviorSubject<User | null>(JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'));

  constructor(private http: HttpClient) {}

  get loggedIn$() { return this._loggedIn$.asObservable(); }
  get isLoggedIn() { return this._loggedIn$.value; }
  get currentUser$() { return this._currentUser$.asObservable(); }

  login(email: string, password: string) {
    return this.http.get<User[]>(`${API}/users`, { params: { email, password } }).pipe(
      map(users => users[0] || null),
      tap(u => {
        if (u) {
          localStorage.setItem(SESSION_KEY, JSON.stringify(u));
          this._currentUser$.next(u);
          this._loggedIn$.next(true);
        }
      }),
      map(u => !!u)
    );
  }

  logout() {
    localStorage.removeItem(SESSION_KEY);
    this._currentUser$.next(null);
    this._loggedIn$.next(false);
  }
}
