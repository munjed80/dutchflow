import "server-only";
import data from "@/data/placement.json";
import a2Data from "@/data/placement-a2.json";
import type { PlacementBank } from "@/lib/placement-types";

// Only server modules and content-validation tests may import the answer bank.
// Content shape and cross-references are checked by the required native test gate.
export const placementBank = data as PlacementBank;

export const placementA2Bank = a2Data as PlacementBank;
export function placementBankForRevision(revision: unknown) {
  return [placementBank, placementA2Bank].find((bank) => bank.revision === revision);
}
