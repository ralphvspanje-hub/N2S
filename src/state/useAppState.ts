import { useCallback, useEffect, useMemo, useState } from "react";
import type { Account, AppState, MonthlyRating, Rating, Subscription } from "./types";
import { loadState, saveState } from "../lib/storage";
import { currentYearMonth } from "../lib/format";

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function useAppState() {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const addAccount = useCallback((data: Omit<Account, "id">) => {
    setState((s) => ({ ...s, accounts: [...s.accounts, { id: uid(), ...data }] }));
  }, []);

  const removeAccount = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      accounts: s.accounts.filter((a) => a.id !== id),
      subscriptions: s.subscriptions.filter((sub) => sub.accountId !== id),
    }));
  }, []);

  const addSubscription = useCallback(
    (data: Omit<Subscription, "id" | "createdAt">) => {
      setState((s) => ({
        ...s,
        subscriptions: [
          ...s.subscriptions,
          { id: uid(), createdAt: new Date().toISOString(), ...data },
        ],
      }));
    },
    []
  );

  const removeSubscription = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      subscriptions: s.subscriptions.filter((sub) => sub.id !== id),
      usage: s.usage.filter((u) => u.subscriptionId !== id),
      ratings: s.ratings.filter((r) => r.subscriptionId !== id),
    }));
  }, []);

  const logUse = useCallback((subscriptionId: string) => {
    setState((s) => ({
      ...s,
      usage: [
        ...s.usage,
        { id: uid(), subscriptionId, ts: new Date().toISOString() },
      ],
    }));
  }, []);

  const setRating = useCallback((subscriptionId: string, rating: Rating) => {
    const yearMonth = currentYearMonth();
    setState((s) => {
      const idx = s.ratings.findIndex(
        (r) => r.subscriptionId === subscriptionId && r.yearMonth === yearMonth
      );
      const entry: MonthlyRating = {
        subscriptionId,
        yearMonth,
        rating,
        setAt: new Date().toISOString(),
      };
      const ratings = [...s.ratings];
      if (idx >= 0) ratings[idx] = entry;
      else ratings.push(entry);
      return { ...s, ratings };
    });
  }, []);

  const acknowledgeReview = useCallback(() => {
    setState((s) => ({ ...s, lastReviewedMonth: currentYearMonth() }));
  }, []);

  const usageCountThisMonth = useMemo(() => {
    const ym = currentYearMonth();
    const map = new Map<string, number>();
    for (const u of state.usage) {
      if (u.ts.slice(0, 7) === ym) {
        map.set(u.subscriptionId, (map.get(u.subscriptionId) ?? 0) + 1);
      }
    }
    return map;
  }, [state.usage]);

  const ratingThisMonth = useMemo(() => {
    const ym = currentYearMonth();
    const map = new Map<string, Rating>();
    for (const r of state.ratings) {
      if (r.yearMonth === ym) map.set(r.subscriptionId, r.rating);
    }
    return map;
  }, [state.ratings]);

  return {
    state,
    addAccount,
    removeAccount,
    addSubscription,
    removeSubscription,
    logUse,
    setRating,
    acknowledgeReview,
    usageCountThisMonth,
    ratingThisMonth,
  };
}

export type AppStateApi = ReturnType<typeof useAppState>;
