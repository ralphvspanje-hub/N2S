import { useMemo, useState } from "react";
import type { AppStateApi } from "../state/useAppState";
import { SubscriptionRow } from "./SubscriptionRow";
import { AddSubscriptionModal } from "./AddSubscriptionModal";
import { nextChargeDate } from "../lib/billing";
import { currentMonthName } from "../lib/format";

export function SubscriptionList({ api }: { api: AppStateApi }) {
  const [adding, setAdding] = useState(false);
  const monthName = currentMonthName();

  const sorted = useMemo(() => {
    return [...api.state.subscriptions].sort(
      (a, b) => nextChargeDate(a).getTime() - nextChargeDate(b).getTime()
    );
  }, [api.state.subscriptions]);

  const accountById = useMemo(() => {
    const m = new Map<string, (typeof api.state.accounts)[number]>();
    for (const a of api.state.accounts) m.set(a.id, a);
    return m;
  }, [api.state.accounts]);

  const existingSlugs = useMemo(
    () => new Set(api.state.subscriptions.map((s) => s.catalogSlug)),
    [api.state.subscriptions]
  );

  return (
    <section>
      <div className="flex items-baseline justify-between mt-8 mb-3">
        <h3 className="font-serif text-[18px] font-normal m-0">Subscriptions</h3>
        <span className="label-sm">Sort: next charge</span>
      </div>

      {sorted.length === 0 && (
        <div
          className="bg-espresso rounded-card border border-espresso-border text-gold-muted text-center py-10 font-sans text-[12px] tracking-[0.06em]"
        >
          No subscriptions yet. Add your first one below.
        </div>
      )}

      {sorted.map((sub) => (
        <SubscriptionRow
          key={sub.id}
          subscription={sub}
          account={accountById.get(sub.accountId) ?? null}
          usesThisMonth={api.usageCountThisMonth.get(sub.id) ?? 0}
          monthName={monthName}
          onLogUse={() => api.logUse(sub.id)}
          onRemove={() => api.removeSubscription(sub.id)}
        />
      ))}

      <button
        type="button"
        onClick={() => setAdding(true)}
        className="w-full mt-1.5 rounded-card border border-dashed border-[#b8a880] text-taupe py-5 font-sans text-[12px] tracking-[0.1em] uppercase hover:bg-paper-2"
      >
        + Add subscription
      </button>

      <AddSubscriptionModal
        open={adding}
        onClose={() => setAdding(false)}
        accounts={api.state.accounts}
        existingSlugs={existingSlugs}
        onAdd={api.addSubscription}
      />
    </section>
  );
}
