import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then(
        (m) => m.HomePage
      )
  },

  {
    path: 'rutinas',
    loadComponent: () =>
      import('./pages/rutinas/rutinas.page').then(
        (m) => m.RutinasPage
      )
  },

  {
    path: 'detalle-rutina/:id',
    loadComponent: () =>
      import('./pages/detalle-rutina/detalle-rutina.page').then(
        (m) => m.DetalleRutinaPage
      )
  },

  {
    path: 'configuracion',
    loadComponent: () =>
      import('./pages/configuracion/configuracion.page').then(
        (m) => m.ConfiguracionPage
      )
  }

];