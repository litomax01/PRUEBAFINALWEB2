import { Component } from '@angular/core';
import { NuevoLibroFormComponent } from '../../components/libros/nuevo-libro-form/nuevo-libro-form.component';

@Component({
  selector: 'app-nuevo-libro',
  standalone: true,
  imports: [NuevoLibroFormComponent],
  template: `<app-nuevo-libro-form></app-nuevo-libro-form>`
})
export class NuevoLibroComponent {}
