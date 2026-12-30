import { Component, computed, signal } from '@angular/core';
import { Batch, BatchStatus } from '../batches/batch.model';
import { mockBatches } from '../batches/batches.mock';
import { DatePipe } from '@angular/common';

type StatusFilter = BatchStatus | 'all';

@Component({
  imports: [DatePipe],
  selector: 'app-batch-list',
  styleUrl: './batch-list.css',
  templateUrl: './batch-list.html',
})
export class BatchList {
  protected readonly batches = signal<Batch[]>(mockBatches);
  protected readonly statusOptions: StatusFilter[] = ['all', 'quarantine', 'rejected', 'released'];
  protected readonly selectedStatus = signal<StatusFilter>('all');

  protected readonly filteredBatches = computed(() => {
    if (this.selectedStatus() === 'all') {
      return this.batches();
    }
    return this.batches().filter((batch) => batch.status === this.selectedStatus())
  });

  setStatus(event: Event) {
    console.log((event.target as HTMLSelectElement).value)
    this.selectedStatus.set((event.target as HTMLSelectElement).value as StatusFilter);
  }
}
