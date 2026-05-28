import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/episodes/episodes.routes').then(m => m.EPISODES_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
