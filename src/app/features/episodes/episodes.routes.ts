import { Routes } from '@angular/router';

export const EPISODES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/episode-list/episode-list.component').then(m => m.EpisodeListComponent),
  },
];
