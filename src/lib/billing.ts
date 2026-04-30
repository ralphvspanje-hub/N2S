import type { Subscription } from "../state/types";

export function nextChargeDate(sub: Subscription, today: Date = new Date()): Date {
  const day = clampBillingDay(sub.billingDay);
  const thisMonth = new Date(today.getFullYear(), today.getMonth(), day);
  const cutoff = today.getDate();
  if (day >= cutoff) return thisMonth;
  return new Date(today.getFullYear(), today.getMonth() + 1, day);
}

function clampBillingDay(d: number): number {
  if (d < 1) return 1;
  if (d > 28) return 28;
  return Math.floor(d);
}

export function totalMonthlyCents(subs: Subscription[]): number {
  return subs.reduce((acc, s) => acc + s.priceCents, 0);
}

export function totalForAccountCents(subs: Subscription[], accountId: string): number {
  return subs
    .filter((s) => s.accountId === accountId)
    .reduce((acc, s) => acc + s.priceCents, 0);
}

export function soonestNextCharge(subs: Subscription[], today: Date = new Date()): Subscription | null {
  if (subs.length === 0) return null;
  let best: Subscription = subs[0];
  let bestTime = nextChargeDate(best, today).getTime();
  for (let i = 1; i < subs.length; i++) {
    const t = nextChargeDate(subs[i], today).getTime();
    if (t < bestTime) {
      best = subs[i];
      bestTime = t;
    }
  }
  return best;
}
