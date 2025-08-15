import { Routes } from '@angular/router';
import { canActivateAuth } from './guards/auth.guard';
import { canDeactivatePending } from './guards/pending-changes.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login',        loadComponent: () => import('./components/login-page/login-page.component').then(m => m.LoginPageComponent) },
  { path: 'register',     loadComponent: () => import('./components/register-page/register-page.component').then(m => m.RegisterPageComponent) },
  { path: 'libros',       loadComponent: () => import('./components/libros-page/libros-page.component').then(m => m.LibrosPageComponent), canActivate: [canActivateAuth] },
  { path: 'nuevo-libro',  loadComponent: () => import('./components/nuevo-libro-page/nuevo-libro-page.component').then(m => m.NuevoLibroPageComponent), canActivate: [canActivateAuth], canDeactivate: [canDeactivatePending] },
  { path: '**', redirectTo: 'login' }
];
