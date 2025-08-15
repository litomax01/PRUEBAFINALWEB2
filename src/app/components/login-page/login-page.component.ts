import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NavBarComponent } from '../navbar/navbar.component';
import { AuthService } from '../../services/auth.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [NavBarComponent, ReactiveFormsModule, RouterLink, NgIf],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  error = '';

  submit() {
    const { email, password } = this.form.value;
    if (this.form.invalid) {
      this.error = 'Complete los campos correctamente.';
      return;
    }
    const ok = this.auth.login(email!, password!);
    if (ok) {
      const redir = localStorage.getItem('redirectUrl') || '/libros';
      localStorage.removeItem('redirectUrl');
      this.router.navigateByUrl(redir);
    } else {
      this.error = 'Credenciales inválidas.';
    }
  }
}
