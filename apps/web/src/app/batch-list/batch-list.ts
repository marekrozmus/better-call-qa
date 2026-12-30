import { Component, computed, inject, signal } from '@angular/core';
import { BatchStatus } from '../batches/batch.model';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BatchService } from '../batches/batch.service';
import { RouterLink } from '@angular/router';

type StatusFilter = BatchStatus | 'all';

@Component({
  imports: [DatePipe, FormsModule, RouterLink],
  selector: 'app-batch-list',
  styleUrl: './batch-list.css',
  templateUrl: './batch-list.html',
})
export class BatchList {
  private readonly batchService = inject(BatchService);
  protected readonly batches = this.batchService.batches;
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
}
