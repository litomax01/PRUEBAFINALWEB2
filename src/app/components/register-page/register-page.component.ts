import { Component } from '@angular/core';
import { NavBarComponent } from '../navbar/navbar.component';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NavBarComponent],
  templateUrl: './register-page.component.html'
})
export class RegisterPageComponent {
  msg = '';
  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(private fb: FormBuilder, private usuarios: UsuarioService, private router: Router) {}

  submit() {
    if (this.form.invalid) return;
    this.usuarios.postUsuario(this.form.value).subscribe(() => this.router.navigateByUrl('/login'));
  }
}
