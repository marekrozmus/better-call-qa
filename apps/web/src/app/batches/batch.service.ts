import { Service, signal } from '@angular/core';
import { Batch, BatchStatus, TestResults } from './batch.model';
import { mockBatches } from './batches.mock';

@Service()
export class BatchService {
  public readonly batches = signal<Batch[]>(mockBatches);

  saveResults(id: string, results:TestResults) {
    this.batches.update((prev) => prev.map((batch) => batch.id === id ? ({ ...batch, results }) : batch));
  }

  setStatus(id: string, status: BatchStatus) {
    this.batches.update((prev) => prev.map((batch) => batch.id === id ? ({ ...batch, status }) : batch));
  }
}
