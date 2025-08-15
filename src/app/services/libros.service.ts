import { Injectable, signal } from '@angular/core';

export interface Libro {
  id: number;
  titulo: string;
  autor: string;
  anio: number;
  precio: number;
  creadoEl: string; // ISO date
}

@Injectable({ providedIn: 'root' })
export class LibrosService {
  private _seq = 3;
  private _libros = signal<Libro[]>([
    { id: 1, titulo: 'El Quijote', autor: 'Cervantes', anio: 1605, precio: 25.5, creadoEl: new Date().toISOString() },
    { id: 2, titulo: 'Cien años de soledad', autor: 'G. García Márquez', anio: 1967, precio: 30, creadoEl: new Date().toISOString() },
    { id: 3, titulo: 'Rayuela', autor: 'Julio Cortázar', anio: 1963, precio: 22, creadoEl: new Date().toISOString() },
  ]);

  libros = this._libros.asReadonly();

  add(libro: Omit<Libro,'id'|'creadoEl'>) {
    this._libros.update(arr => [
      ...arr,
      { ...libro, id: ++this._seq, creadoEl: new Date().toISOString() }
    ]);
  }
}
