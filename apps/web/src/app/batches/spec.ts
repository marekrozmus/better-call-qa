import { TestResults } from "./batch.model";

export const SPEC = {
  ph: { min: 5.5, max: 7.5 },
  assay: { min: 95, max: 105 },
};

export function isOutOfSpec(results: TestResults) {
  const { ph, assay } = results;

  return (ph < SPEC.ph.min || ph > SPEC.ph.max) || (assay < SPEC.assay.min || assay > SPEC.assay.max);
}