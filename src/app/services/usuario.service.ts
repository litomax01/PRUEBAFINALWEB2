import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private readonly API_BASE = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  postUsuario(usuario: any): Observable<any> {
    return this.http.post<any>(`${this.API_BASE}.json`, usuario);
  }

  getUsuarios(): Observable<any> {
    return this.http.get<any>(`${this.API_BASE}.json`);
  }

  getUsuarioById(id: string): Observable<any> {
    return this.http.get<any>(`${this.API_BASE}/${id}.json`);
  }

  deleteUsuario(id: string): Observable<any> {
    return this.http.delete<any>(`${this.API_BASE}/${id}.json`);
  }

  putUsuario(id: string, usuario: any): Observable<any> {
    return this.http.put<any>(`${this.API_BASE}/${id}.json`, usuario);
  }
}
