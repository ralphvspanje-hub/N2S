import { useMemo, useState } from "react";
import type { Account, Subscription } from "../state/types";
import { CATALOG, getCatalogEntry } from "../data/catalog";
import { Modal } from "./Modal";
import { BrandLogo } from "./BrandLogo";
import { formatEuro } from "../lib/format";

export function AddSubscriptionModal({
  open,
  onClose,
  accounts,
  existingSlugs,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  accounts: Account[];
  existingSlugs: Set<string>;
  onAdd: (s: Omit<Subscription, "id" | "createdAt">) => void;
}) {
  const [slug, setSlug] = useState<string>("");
  const [priceCents, setPriceCents] = useState<number>(0);
  const [billingDay, setBillingDay] = useState<number>(1);
  const [accountId, setAccountId] = useState<string>(accounts[0]?.id ?? "");

  const available = useMemo(
    () => CATALOG.filter((c) => !existingSlugs.has(c.slug)),
    [existingSlugs]
  );

  const entry = slug ? getCatalogEntry(slug) : null;

  function pickService(s: string) {
    setSlug(s);
    const e = getCatalogEntry(s);
    if (e) setPriceCents(e.defaultPriceCents);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!slug || !accountId || priceCents <= 0) return;
    onAdd({
      catalogSlug: slug,
      priceCents,
      currency: "EUR",
      billingDay,
      accountId,
    });
    setSlug("");
    setPriceCents(0);
    setBillingDay(1);
    onClose();
  }

  const canSubmit = !!slug && !!accountId && priceCents > 0 && billingDay >= 1 && billingDay <= 28;

  return (
    <Modal open={open} onClose={onClose} title="Add a subscription">
      {accounts.length === 0 ? (
        <div className="font-sans text-[13px] text-taupe-2 leading-relaxed">
          Add a bank account first — every subscription needs to be assigned to one.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <div className="label-sm mb-2">Service</div>
            <div className="grid grid-cols-2 gap-2 max-h-[260px] overflow-y-auto pr-1">
              {available.map((c) => (
                <button
                  type="button"
                  key={c.slug}
                  onClick={() => pickService(c.slug)}
                  className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-left transition-colors ${
                    slug === c.slug
                      ? "border-oxblood bg-paper"
                      : "border-hairline-2 bg-white hover:border-hairline"
                  }`}
                >
                  <BrandLogo logo={c.logo} size="sm" />
                  <span className="font-sans text-[12px] text-ink truncate">{c.name}</span>
                </button>
              ))}
              {available.length === 0 && (
                <div className="col-span-2 font-sans text-[12px] text-taupe-2 py-3">
                  All catalog services are already added.
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <div className="label-sm mb-1.5">Price (€)</div>
              <input
                type="number"
                step="0.01"
                min="0"
                value={priceCents ? (priceCents / 100).toString() : ""}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setPriceCents(isNaN(v) ? 0 : Math.round(v * 100));
                }}
                placeholder={entry ? formatEuro(entry.defaultPriceCents) : "9.99"}
                className="w-full px-3 py-2 rounded-md border border-hairline bg-white font-sans text-[14px] text-ink focus:outline-none focus:border-oxblood"
              />
            </label>
            <label className="block">
              <div className="label-sm mb-1.5">Billing day (1–28)</div>
              <input
                type="number"
                min="1"
                max="28"
                value={billingDay}
                onChange={(e) => setBillingDay(Math.max(1, Math.min(28, parseInt(e.target.value || "1"))))}
                className="w-full px-3 py-2 rounded-md border border-hairline bg-white font-sans text-[14px] text-ink focus:outline-none focus:border-oxblood"
              />
            </label>
          </div>

          <label className="block">
            <div className="label-sm mb-1.5">Paid from</div>
            <select
              value={accountId}
              onChange={(e) => setAccountId(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-hairline bg-white font-sans text-[14px] text-ink focus:outline-none focus:border-oxblood"
            >
              {accounts.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ··{a.last4}
                </option>
              ))}
            </select>
          </label>

          <div className="flex gap-2 justify-end pt-1">
            <button type="button" onClick={onClose} className="pill-btn-outline">
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="pill-btn bg-oxblood text-cream border border-oxblood hover:bg-[#8a2424] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Add
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
