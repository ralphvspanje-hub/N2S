import type { Rating } from "../state/types";

export type Verdict = "over" | "under" | "fair";

export const OVER_RATED_USES_THRESHOLD = 3;
export const UNDER_RATED_USES_THRESHOLD = 8;

export function computeVerdict(rating: Rating | null | undefined, usesThisMonth: number): Verdict | null {
  if (rating == null) return null;
  if (rating >= 4 && usesThisMonth < OVER_RATED_USES_THRESHOLD) return "over";
  if (rating <= 2 && usesThisMonth >= UNDER_RATED_USES_THRESHOLD) return "under";
  return "fair";
}

export function verdictLabel(v: Verdict): string {
  switch (v) {
    case "over":
      return "Over-rated";
    case "under":
      return "Under-rated";
    case "fair":
      return "Fair use";
  }
}
