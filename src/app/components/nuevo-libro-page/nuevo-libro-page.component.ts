import { Component } from '@angular/core';
import { NavBarComponent } from '../navbar/navbar.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LibrosService } from '../../services/libros.service';
import { DirtyAware } from '../../guards/pending-changes.guard';

@Component({
  selector: 'app-nuevo-libro-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NavBarComponent],
  templateUrl: './nuevo-libro-page.component.html'
})
export class NuevoLibroPageComponent implements DirtyAware {
  form = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(3)]],
    autor: ['', [Validators.required]],
    anio: [null, [Validators.required, Validators.min(1901)]],
    precio: [null, [Validators.required, Validators.min(0.01)]],
  });

  constructor(private fb: FormBuilder, private libros: LibrosService, private router: Router) {}

  save() {
    if (this.form.invalid) return;
    const { titulo, autor, anio, precio } = this.form.value;
    this.libros.add({ titulo: titulo!, autor: autor!, anio: +anio!, precio: +precio! })
      .subscribe(() => { this.form.markAsPristine(); this.router.navigateByUrl('/libros'); });
  }

  hasPendingChanges(): boolean { return this.form.dirty; }
}
