import { effect, Service, signal } from '@angular/core';
import { AuditEntry, Batch, BatchStatus, TestResults } from './batch.model';
import { mockBatches } from './batches.mock';

const localStorageKey = 'better-call-qa.batches';

function loadBatches(): Batch[] {
  const stored = localStorage.getItem(localStorageKey);
  if (!stored) {
    return mockBatches;
  }

  try {
    return JSON.parse(stored);
  } catch {
    return mockBatches;
  }
}

@Service()
export class BatchService {
  public readonly batches = signal<Batch[]>(loadBatches());

  constructor() {
    effect(() => {
      localStorage.setItem(localStorageKey, JSON.stringify(this.batches()))
    })
  }

  saveResults(id: string, results: TestResults) {
    this.updateBatch(id, (batch) => {
      const entry: AuditEntry = {
        action: 'results saved',
        at: new Date().toISOString(),
        details: `pH: ${batch.results?.ph ?? '-'} -> ${results.ph}, assay: ${batch.results?.assay ?? '-'} -> ${results.assay}`,
        user: 'Test user',
      };

      return { ...batch, results, history: [...(batch.history ?? []), entry] };
    })
  }

  setStatus(id: string, status: Exclude<BatchStatus, 'quarantine'>  ) {
    this.updateBatch(id, (batch) => {
      const entry: AuditEntry = {
        action: status,
        at: new Date().toISOString(),
        details: `status: ${batch.status} -> ${status}`,
        user: 'Test user',
      };
      
      return { ...batch, status, history: [...(batch.history ?? []), entry] };
    });
  }

  private updateBatch(id: string, change: (batch: Batch) => Batch) {
    this.batches.update((prev) => prev.map((batch) => batch.id === id ? change(batch) : batch))
  }
}
