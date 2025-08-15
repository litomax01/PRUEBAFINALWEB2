import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NavBarComponent } from '../navbar/navbar.component';
import { UsuarioService } from '../../services/usuario.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, NavBarComponent],
  templateUrl: './register-page.component.html',
  styleUrls: ['./register-page.component.css']
})
export class RegisterPageComponent {
  private fb = inject(FormBuilder);
  private usuarios = inject(UsuarioService);
  private auth = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  msg = '';

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const r = this.usuarios.register(this.form.value as any);
    this.msg = r.msg;
    if (r.ok) {
      
      this.auth.login(this.form.value.email!, this.form.value.password!);
      this.router.navigateByUrl('/libros');
    }
  }
}
