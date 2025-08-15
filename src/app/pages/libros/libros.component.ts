import { Component } from '@angular/core';
import { LibrosViewComponent } from '../../components/libros/libros-view/libros-view.component';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [LibrosViewComponent],
  template: `<app-libros-view></app-libros-view>`
})
export class LibrosComponent {}
