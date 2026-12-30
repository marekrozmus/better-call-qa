import { Routes } from '@angular/router';
import { BatchList } from './batch-list/batch-list';
import { BatchDetails } from './batch-details/batch-details';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: BatchList },
  {
    path: 'batches/:id',
    loadComponent: () => import('./batch-details/batch-details').then((m) => m.BatchDetails),
  },
  { path: '**', loadComponent: () => import('./not-found/not-found').then((m) => m.NotFound) },
];
