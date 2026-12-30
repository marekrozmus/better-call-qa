import { Component, computed, inject, input } from '@angular/core';
import { BatchService } from '../batches/batch.service';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BatchResults } from '../batch-results/batch-results';
import { isOutOfSpec } from '../batches/spec';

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

  protected readonly releaseBlockers = computed(() => {
    const blockers: string[] = [];
    const currentBatch = this.batch();
    const today = new Date().toLocaleDateString('sv-SE');

    if (currentBatch) {
      if (!currentBatch.results) {
        blockers.push('No test results');
      }
      if (currentBatch.expiryDate < today) {
        blockers.push('Batch expired');
      }
      if (currentBatch.status !== 'quarantine') {
        blockers.push('Batch is not in quarantine');
      }
      if (currentBatch.results && isOutOfSpec(currentBatch.results)) {
        blockers.push('Out of spec');
      }
    }

    return blockers;
  });

  protected release() {
    if (this.releaseBlockers().length === 0) {
      this.batchService.setStatus(this.id(), 'released');
    }
  }

  protected reject() {
    if (this.batch()?.status === 'quarantine') {
      this.batchService.setStatus(this.id(), 'rejected');
    }
  }
}
