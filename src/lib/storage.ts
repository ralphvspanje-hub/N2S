import type { AppState } from "../state/types";

const KEY = "n2s:state:v1";

export const emptyState: AppState = {
  accounts: [],
  subscriptions: [],
  usage: [],
  ratings: [],
};

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      accounts: parsed.accounts ?? [],
      subscriptions: parsed.subscriptions ?? [],
      usage: parsed.usage ?? [],
      ratings: parsed.ratings ?? [],
      lastReviewedMonth: parsed.lastReviewedMonth,
    };
  } catch {
    return emptyState;
  }
}

export function saveState(state: AppState): void {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function clearState(): void {
  localStorage.removeItem(KEY);
}
