import { useState } from "react";
import type { Account, Subscription } from "../state/types";
import { getCatalogEntry } from "../data/catalog";
import { BrandLogo } from "./BrandLogo";
import { formatChargeDate, formatEuro } from "../lib/format";
import { nextChargeDate } from "../lib/billing";

export function SubscriptionRow({
  subscription,
  account,
  usesThisMonth,
  monthName,
  onLogUse,
  onRemove,
}: {
  subscription: Subscription;
  account: Account | null;
  usesThisMonth: number;
  monthName: string;
  onLogUse: () => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = useState(false);
  const entry = getCatalogEntry(subscription.catalogSlug);
  if (!entry) return null;

  const charge = formatChargeDate(nextChargeDate(subscription));
  const accountLabel = account ? `${account.name} ··${account.last4}` : "No account";
  const accountColor = account?.color ?? "#8c6f4d";

  return (
    <div
      className="bg-espresso rounded-card border border-espresso-border mb-2.5 cursor-pointer transition-colors duration-150"
      onClick={() => setOpen((o) => !o)}
    >
      <div className="flex items-center gap-3.5 px-4 py-4">
        <BrandLogo logo={entry.logo} />
        <div className="flex-1 min-w-0">
          <div className="font-serif text-cream text-[16px] truncate">{entry.name}</div>
          <div className="label-row-meta mt-1">
            <span
              className="inline-block w-[5px] h-[5px] rounded-full mr-1.5 mb-[1px] align-middle"
              style={{ background: accountColor }}
            />
            {charge} — {accountLabel}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-sans text-gold text-[16px] font-medium tabular-nums">
            {`€ ${formatEuro(subscription.priceCents)}`}
          </div>
          <div className="font-sans text-[9px] tracking-[0.12em] uppercase text-[#7a6a55] mt-1">
            {usesThisMonth} {usesThisMonth === 1 ? "use" : "uses"} · {monthName}
          </div>
        </div>
      </div>

      {open && (
        <div
          className="flex items-center gap-2.5 px-4 pb-4 pl-[68px]"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="pill-action-primary"
            onClick={onLogUse}
          >
            + Used it today
          </button>
          <a
            className="pill-action no-underline"
            href={entry.openUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open ↗
          </a>
          <a
            className="pill-action-danger no-underline"
            href={entry.cancelUrl}
            target="_blank"
            rel="noreferrer"
          >
            Cancel ↗
          </a>
          <button
            className="ml-auto font-sans text-[10px] tracking-[0.12em] uppercase text-[#5a4a36] hover:text-[#a44a2a]"
            onClick={() => {
              if (confirm(`Remove ${entry.name}? This deletes its usage and ratings too.`)) {
                onRemove();
              }
            }}
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}
