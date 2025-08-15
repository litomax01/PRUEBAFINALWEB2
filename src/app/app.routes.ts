import { Routes } from '@angular/router';
import { canActivateAuth } from './guards/auth.guard';
import { canDeactivatePending } from './guards/pending-changes.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },

  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent) },

  { path: 'libros', loadComponent: () => import('./pages/libros/libros.component').then(m => m.LibrosComponent), canActivate: [canActivateAuth] },
  { path: 'nuevo-libro', loadComponent: () => import('./pages/nuevo-libro/nuevo-libro.component').then(m => m.NuevoLibroComponent), canActivate: [canActivateAuth], canDeactivate: [canDeactivatePending] },

  { path: '**', redirectTo: 'login' }
];
