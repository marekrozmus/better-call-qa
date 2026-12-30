import { Batch } from "./batch.model";

export const mockBatches: Batch[] = [
  {
    batchNumber: "BCQA-2026-001",
    expiryDate: "2030-01-12",
    id: "1",
    productName: "Febrolin",
    status: 'released'
  },
  {
    batchNumber: "BCQA-2026-002",
    expiryDate: "2028-03-17",
    id: "2",
    productName: "Gardimax Plus",
    status: 'released'
  },
  {
    batchNumber: "BCQA-2026-003",
    expiryDate: "2035-12-23",
    id: "3",
    productName: "Livercare",
    status: 'released'
  },
  {
    batchNumber: "BCQA-2026-004",
    expiryDate: "2027-07-02",
    id: "4",
    productName: "Neurovit B6",
    status: 'rejected'
  },
  {
    batchNumber: "BCQA-2026-005",
    expiryDate: "2020-03-12",
    id: "5",
    productName: "Alergonex",
    status: 'quarantine'
  },
  {
    batchNumber: "BCQA-2026-006",
    expiryDate: "2030-03-12",
    id: "6",
    productName: "Alergonex super",
    status: 'quarantine'
  }
];
