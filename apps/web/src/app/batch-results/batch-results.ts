import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { form, FormField, max, min, required } from '@angular/forms/signals';
import { BatchService } from '../batches/batch.service';

const SPEC = {
  ph: { min: 5.5, max: 7.5 },
  assay: { min: 95, max: 105 },
};

@Component({
  imports: [FormField],
  selector: 'app-batch-results',
  styleUrl: './batch-results.css',
  templateUrl: './batch-results.html',
})
export class BatchResults {
  protected readonly spec = SPEC;
  private readonly batchService = inject(BatchService);
  protected readonly batch = computed(() => {
    return this.batchService.batches().find((batch) => batch.id === this.batchId());
  });
  protected readonly model = linkedSignal(() => this.batch()?.results ?? { ph: 7, assay: 100 });
  protected readonly resultsForm = form(this.model, (path) => {
    required(path.ph, { message: 'pH is required' });
    min(path.ph, 0, { message: 'Minimum value is 0' });
    max(path.ph, 14, { message: 'Maximum value is 14' });
    required(path.assay, { message: 'Assay is required' });
    min(path.assay, 0, { message: 'Minimum value is 0' });
  });

  batchId = input.required<string>();

  protected readonly phOutOfSpec = computed(() => {
    const ph = this.model().ph;

    return ph < SPEC.ph.min || ph > SPEC.ph.max;
  });

  protected readonly assayOutOfSpec = computed(() => {
    const assay = this.model().assay;

    return assay < SPEC.assay.min || assay > SPEC.assay.max;
  });

  protected save() {
    this.batchService.saveResults(this.batchId(), this.model());
  }
}
