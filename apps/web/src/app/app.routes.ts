import { Routes } from '@angular/router';
import { BatchList } from './batch-list/batch-list';
import { BatchDetails } from './batch-details/batch-details';

export const routes: Routes = [
  { path: '', component: BatchList },
  { path: 'batches/:id', component: BatchDetails }
];
