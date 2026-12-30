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
  protected readonly searchTerm = signal<string>('');

  protected readonly filteredBatches = computed(() => {
    const status = this.selectedStatus();
    const term = this.searchTerm().trim().toLocaleLowerCase();

    return this.batches().filter((batch) => 
      (status === 'all' || status === batch.status) &&
      batch.productName.toLocaleLowerCase().includes(term)
    );
  });

  setStatus(event: Event) {
    this.selectedStatus.set((event.target as HTMLSelectElement).value as StatusFilter);
  }

  setSearchTerm(event: Event) {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }
}
