import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Libro {
  id?: number;
  titulo: string;
  autor: string;
  anio: number;
  precio: number;
  fecha?: Date;
}

@Injectable({ providedIn: 'root' })
export class LibrosService {
  private libros: Libro[] = [
    { id: 1, titulo: 'Clean Code', autor: 'Robert C. Martin', anio: 2008, precio: 35, fecha: new Date(2008,7,1) },
    { id: 2, titulo: "You Don't Know JS", autor: 'Kyle Simpson', anio: 2015, precio: 28, fecha: new Date(2015,0,15) }
  ];
  private nextId = 3;

  getAll(): Observable<Libro[]> { return of([...this.libros]); }

  add(libro: Libro): Observable<Libro> {
    const nuevo: Libro = { ...libro, id: this.nextId++, fecha: libro.fecha ?? new Date() };
    this.libros = [...this.libros, nuevo];
    return of(nuevo);
  }
}
