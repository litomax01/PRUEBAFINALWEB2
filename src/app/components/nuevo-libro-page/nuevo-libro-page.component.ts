import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NavBarComponent } from '../navbar/navbar.component';
import { LibrosService, Libro } from '../../services/libros.service';

@Component({
  selector: 'app-nuevo-libro-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, NavBarComponent],
  templateUrl: './nuevo-libro-page.component.html',
  styleUrls: ['./nuevo-libro-page.component.css'],
})
export class NuevoLibroPageComponent {
  form = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(3)]],
    autor: ['', [Validators.required]],
    anio: [1901, [Validators.required, Validators.min(1901)]],
    precio: [1, [Validators.required, Validators.min(0.01)]],
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private libros: LibrosService
  ) {}

  // Para el CanDeactivate
  isDirty(): boolean {
    return this.form.dirty;
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.value;

    const libro: Libro = {
      id: Date.now(),                    // <-- number (soluciona TS2322)
      titulo: String(v.titulo ?? ''),
      autor: String(v.autor ?? ''),
      anio: Number(v.anio ?? 0),
      precio: Number(v.precio ?? 0),
      creadoEl: new Date().toISOString(),              // <-- propiedad requerida en tu interfaz
    };

    this.libros.add(libro);
    this.form.markAsPristine();
    this.router.navigateByUrl('/libros');
  }
}
