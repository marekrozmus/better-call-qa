import { Component, signal } from '@angular/core';
import { form, FormField, max, min, required } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-batch-results',
  styleUrl: './batch-results.css',
  templateUrl: './batch-results.html',
})
export class BatchResults {
  protected readonly model = signal({ ph: 7, assay: 100 });
  protected readonly resultsForm = form(this.model, (path) => {
    required(path.ph, { message: 'pH is required' });
    min(path.ph, 0, { message: "Minimum value is 0" });
    max(path.ph, 14, { message: "Maximum value is 14" });
    required(path.assay, { message: 'Assay is required' });
    min(path.assay, 0, { message: "Minimum value is 0" });
  });
}
