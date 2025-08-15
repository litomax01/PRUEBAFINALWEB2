import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  email: string;
  name?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user$ = new BehaviorSubject<User | null>(null);
  user$ = this._user$.asObservable();

  isLoggedIn(): boolean {
    return !!this._user$.value;
  }

  currentUser(): User | null {
    return this._user$.value;
  }

  login(email: string, password: string): boolean {
    // Demo simple: valida formato y mínimo 6 caracteres
    if (!email || !password || password.length < 6) return false;
    // Marca sesión
    this._user$.next({ email, name: email.split('@')[0] });
    return true;
  }

  logout(): void {
    this._user$.next(null);
  }
}
