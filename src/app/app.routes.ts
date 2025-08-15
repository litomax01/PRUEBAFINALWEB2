import { Routes } from '@angular/router';

import { LoginPageComponent } from './components/login-page/login-page.component';
import { RegisterPageComponent } from './components/register-page/register-page.component';
import { LibrosPageComponent } from './components/libros-page/libros-page.component';
import { NuevoLibroPageComponent } from './components/nuevo-libro-page/nuevo-libro-page.component';

import { canActivateAuth } from './guards/auth.guard';
import { canDeactivatePending } from './guards/pending-changes.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginPageComponent },
  { path: 'register', component: RegisterPageComponent },
  { path: 'libros', component: LibrosPageComponent, canActivate: [canActivateAuth] },
  { path: 'nuevo-libro', component: NuevoLibroPageComponent, canActivate: [canActivateAuth], canDeactivate: [canDeactivatePending] },
  { path: '**', redirectTo: 'login' }
];
