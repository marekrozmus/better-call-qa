import { Service, signal } from '@angular/core';
import { Batch } from './batch.model';
import { mockBatches } from './batches.mock';

@Service()
export class BatchService {
  public readonly batches = signal<Batch[]>(mockBatches);
}
