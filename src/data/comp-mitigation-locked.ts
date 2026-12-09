// The dataset for a password-protected preview: whatever BcnPreviewLock decrypted into this
// tab, or the invented set until then. Built in only with MITIGATION_DATA=locked (see
// scripts/preview-comp-mitigation.mjs).
import * as sample from './comp-mitigation-sample.ts';

export const UNLOCKED_KEY = 'bcn-comp-mitigation-unlocked';

function unlocked(): typeof sample | null {
  try {
    return JSON.parse(globalThis.sessionStorage?.getItem(UNLOCKED_KEY) ?? 'null') as typeof sample | null;
  } catch {
    return null;
  }
}

export const { DATASET, HISTORY, INCOMING, LAND_COVERS, PLANS, REVISIONS, YEARS } = unlocked() ?? sample;
