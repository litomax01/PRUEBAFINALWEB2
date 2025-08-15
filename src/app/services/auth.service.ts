import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UsuarioService } from './usuario.service';


@Injectable({
  providedIn: 'root'
})
export class AutenticacionService {

  constructor(private http: HttpClient, private servicioClientes: UsuarioService) { }

  private usuarioValido = {
    usuario: 'leo',
    password: '12345'
  };

  login = (usuario: string, password: string) => {
    if (usuario === this.usuarioValido.usuario && password === this.usuarioValido.password) {
      localStorage.setItem('user', usuario)
      return true;
    } else {
      return false;
    }
  }

  sesionIniciada = () => {
    return localStorage.getItem('user') !== null;
  }

  logout = () => {
    localStorage.removeItem('user');
  }
}