import { Routes } from '@angular/router';

export const persona1Routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout.component').then(
        (module) => module.MainLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home').then((module) => module.Home),
      },
    ],
  },
];
