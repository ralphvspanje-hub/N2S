import { useEffect, useRef } from "react";
import type { AppStateApi } from "../state/useAppState";
import { getCatalogEntry } from "../data/catalog";
import { computeVerdict, verdictLabel } from "../lib/verdict";
import { currentMonthName, formatEuro } from "../lib/format";
import type { Rating } from "../state/types";

export function MonthlyReview({
  api,
  scrollSignal,
}: {
  api: AppStateApi;
  scrollSignal: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollSignal > 0 && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [scrollSignal]);

  const subs = api.state.subscriptions;

  return (
    <section
      ref={ref}
      className="mt-9 rounded-card border border-hairline bg-paper-2"
      style={{ padding: "24px 24px 22px" }}
    >
      <span className="label-sm">Monthly review · {currentMonthName()}</span>
      <h4 className="font-serif text-[20px] font-normal mt-1.5 m-0 text-ink">
        Are you getting your money's worth this month?
      </h4>
      <p className="font-sans text-[12px] text-taupe-2 mt-1.5 mb-1">
        Rate each subscription 1 (waste) → 5 (essential). We cross-check your rating against your usage and flag mismatches.
      </p>

      {subs.length === 0 ? (
        <div className="font-sans text-[13px] text-taupe-2 py-4">
          Add a subscription to get a review.
        </div>
      ) : (
        subs.map((sub) => {
          const entry = getCatalogEntry(sub.catalogSlug);
          if (!entry) return null;
          const uses = api.usageCountThisMonth.get(sub.id) ?? 0;
          const rating = api.ratingThisMonth.get(sub.id) ?? null;
          const verdict = computeVerdict(rating, uses);

          return (
            <div
              key={sub.id}
              className="grid items-center py-3.5 border-b border-[#ead7b8] last:border-b-0"
              style={{ gridTemplateColumns: "1fr 110px 200px", columnGap: 16 }}
            >
              <div className="font-serif text-[15px] text-ink">
                {entry.name}
                <small className="block font-sans text-[10px] text-taupe tracking-[0.08em] uppercase mt-1">
                  {uses} {uses === 1 ? "use" : "uses"} · €{formatEuro(sub.priceCents)}
                </small>
              </div>
              <div className="justify-self-end">
                {verdict ? <VerdictPill verdict={verdict} /> : <span className="font-sans text-[10px] text-taupe-2 tracking-[0.1em] uppercase">Rate to see</span>}
              </div>
              <div className="justify-self-end">
                <Scale value={rating} onChange={(r) => api.setRating(sub.id, r)} />
              </div>
            </div>
          );
        })
      )}
    </section>
  );
}

function VerdictPill({ verdict }: { verdict: "over" | "under" | "fair" }) {
  const palette =
    verdict === "over"
      ? { bg: "#f5e3d8", fg: "#a44a2a" }
      : verdict === "under"
      ? { bg: "#dceee2", fg: "#1a4d3a" }
      : { bg: "#eee6d2", fg: "#7a624a" };
  return (
    <span
      className="font-sans text-[10px] tracking-[0.1em] uppercase rounded-full px-2.5 py-1 whitespace-nowrap"
      style={{ background: palette.bg, color: palette.fg }}
    >
      {verdictLabel(verdict)}
    </span>
  );
}

function Scale({
  value,
  onChange,
}: {
  value: Rating | null;
  onChange: (r: Rating) => void;
}) {
  const ratings: Rating[] = [1, 2, 3, 4, 5];
  return (
    <div className="flex gap-1.5">
      {ratings.map((r) => {
        const sel = value === r;
        return (
          <button
            type="button"
            key={r}
            onClick={() => onChange(r)}
            className="w-[30px] h-[30px] rounded-full font-sans text-[11px] flex items-center justify-center transition-colors duration-150"
            style={{
              background: sel ? "#6e1c1c" : "#ffffff",
              color: sel ? "#ffffff" : "#8c6f4d",
              border: `1px solid ${sel ? "#6e1c1c" : "#c9b896"}`,
            }}
          >
            {r}
          </button>
        );
      })}
    </div>
  );
}
