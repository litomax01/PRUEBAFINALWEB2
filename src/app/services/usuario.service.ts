import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private readonly API = 'http://localhost:3000/users';
  constructor(private http: HttpClient) {}
  postUsuario(usuario: any): Observable<any> { return this.http.post(this.API, usuario); }
  getUsuarios(): Observable<any> { return this.http.get(this.API); }
}
