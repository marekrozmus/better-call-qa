import { effect, Service, signal } from '@angular/core';
import { Batch, BatchStatus, TestResults } from './batch.model';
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

  saveResults(id: string, results:TestResults) {
    this.batches.update((prev) => prev.map((batch) => batch.id === id ? ({ ...batch, results }) : batch));
  }

  setStatus(id: string, status: BatchStatus) {
    this.batches.update((prev) => prev.map((batch) => batch.id === id ? ({ ...batch, status }) : batch));
  }
}
