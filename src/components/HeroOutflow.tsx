import { currentMonthName, formatChargeDate, formatEuro, formatEuroAnnual } from "../lib/format";
import { nextChargeDate, soonestNextCharge, totalMonthlyCents } from "../lib/billing";
import type { Subscription } from "../state/types";
import { getCatalogEntry } from "../data/catalog";

export function HeroOutflow({ subscriptions }: { subscriptions: Subscription[] }) {
  const monthlyCents = totalMonthlyCents(subscriptions);
  const next = soonestNextCharge(subscriptions);
  const nextEntry = next ? getCatalogEntry(next.catalogSlug) : null;
  const nextDateStr = next ? formatChargeDate(nextChargeDate(next)) : "—";
  const nextLabel = nextEntry ? `${nextDateStr} · ${nextEntry.name}` : "No subscriptions";

  return (
    <div
      className="mt-8 rounded-card text-cream relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #1c1410 0%, #281a12 100%)",
        padding: "32px 28px 28px",
        boxShadow:
          "0 1px 0 rgba(255,255,255,0.04) inset, 0 14px 30px -12px rgba(28,20,16,0.35)",
      }}
    >
      <div className="font-sans text-[10px] uppercase tracking-[0.15em] text-gold-muted">
        Monthly outflow · {currentMonthName()}
      </div>
      <div
        className="font-serif"
        style={{
          fontSize: 72,
          lineHeight: 1,
          letterSpacing: "-1.5px",
          marginTop: 10,
          color: "#f5ecde",
        }}
      >
        <span style={{ color: "#e8b96a", fontSize: 36, verticalAlign: "top", marginRight: 8, letterSpacing: 0 }}>
          €
        </span>
        {formatEuro(monthlyCents)}
      </div>
      <div className="font-sans text-[12px] text-gold-muted mt-3">
        {subscriptions.length} active subscription{subscriptions.length === 1 ? "" : "s"}
      </div>
      <div className="flex gap-8 mt-5 pt-4 border-t border-[#3a2a20]">
        <div>
          <div className="font-sans text-[10px] uppercase tracking-[0.12em] text-[#8a7558]">
            Annual projection
          </div>
          <div className="font-serif text-[20px] text-cream mt-1">{formatEuroAnnual(monthlyCents)}</div>
        </div>
        <div>
          <div className="font-sans text-[10px] uppercase tracking-[0.12em] text-[#8a7558]">
            Next charge
          </div>
          <div className="font-serif text-[20px] text-cream mt-1">{nextLabel}</div>
        </div>
      </div>
    </div>
  );
}
