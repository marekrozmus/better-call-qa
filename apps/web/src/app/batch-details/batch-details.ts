import { Component, computed, inject, input } from '@angular/core';
import { BatchService } from '../batches/batch.service';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BatchResults } from '../batch-results/batch-results';

@Component({
  imports: [DatePipe, RouterLink, BatchResults],
  selector: 'app-batch-details',
  styleUrl: './batch-details.css',
  templateUrl: './batch-details.html',
})
export class BatchDetails {
  readonly id = input.required<string>();
  private readonly batchService = inject(BatchService);
  private readonly batches = this.batchService.batches;

  protected readonly batch = computed(() => {
    return this.batches().find((batch) => batch.id === this.id());
  });
}
