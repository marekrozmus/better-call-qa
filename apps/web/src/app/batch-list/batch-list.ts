import { Component, signal } from '@angular/core';
import { Batch } from '../batches/batch.model';
import { mockBatches } from '../batches/batches.mock';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-batch-list',
  styleUrl: './batch-list.css',
  templateUrl: './batch-list.html',
})
export class BatchList {
  protected readonly batches = signal<Batch[]>(mockBatches);
}
