export type BatchStatus = 'quarantine' | 'released' | 'rejected';

export type Batch = {
  id: string;
  batchNumber: string;
  productName: string;
  expiryDate: string;
  status: BatchStatus;
  results?: TestResults;
  history?: AuditEntry[];
};

export type TestResults = { ph: number; assay: number };

export type AuditEntry = {
  at: string;
  user: string;
  action: 'results saved' | 'released' | 'rejected';
  details: string;
};