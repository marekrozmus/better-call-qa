export type BatchStatus = 'quarantine' | 'released' | 'rejected';

export type Batch = {
  id: string;
  batchNumber: string;
  productName: string;
  expiryDate: string;
  status: BatchStatus;
  results?: TestResults;
};

export type TestResults = { ph: number; assay: number };