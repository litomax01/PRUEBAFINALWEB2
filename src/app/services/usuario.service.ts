import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private KEY = 'users';

  register(user: {name:string; email:string; password:string}): { ok: boolean; msg: string } {
    const raw = localStorage.getItem(this.KEY);
    const list: any[] = raw ? JSON.parse(raw) : [];
    if (list.some(u => u.email === user.email)) {
      return { ok: false, msg: 'El email ya está registrado' };
    }
    list.push(user);
    localStorage.setItem(this.KEY, JSON.stringify(list));
    return { ok: true, msg: 'Usuario registrado' };
  }


}
