import { useState } from "react";
import type { AppStateApi } from "../state/useAppState";
import { totalForAccountCents } from "../lib/billing";
import { formatEuro } from "../lib/format";
import { AddAccountModal } from "./AddAccountModal";

export function AccountsStrip({ api }: { api: AppStateApi }) {
  const [adding, setAdding] = useState(false);
  const [manage, setManage] = useState(false);

  return (
    <section>
      <div className="flex items-baseline justify-between mt-9 mb-3">
        <h3 className="font-serif text-[18px] font-normal m-0">Accounts</h3>
        <button
          type="button"
          className="label-sm cursor-pointer hover:text-oxblood"
          onClick={() => setManage((m) => !m)}
        >
          {manage ? "Done" : "Manage"}
        </button>
      </div>

      <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
        {api.state.accounts.map((a) => {
          const total = totalForAccountCents(api.state.subscriptions, a.id);
          return (
            <div
              key={a.id}
              className="relative bg-white border border-hairline-2 rounded-[12px] px-3.5 pt-3.5 pb-3 min-w-[160px] flex-shrink-0 overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: a.color }} />
              <div className="font-sans text-[13px] font-medium text-ink">{a.name}</div>
              <div className="font-sans text-[10px] tracking-[0.1em] text-taupe mt-0.5 tabular-nums">
                ··{a.last4}
              </div>
              <div className="font-serif text-[18px] mt-2.5 text-ink tabular-nums">
                {`€ ${formatEuro(total)}`}
              </div>
              {manage && (
                <button
                  type="button"
                  className="absolute top-2 right-2 font-sans text-[9px] tracking-[0.1em] uppercase text-[#a44a2a] hover:underline"
                  onClick={() => {
                    if (
                      confirm(
                        `Remove ${a.name} ··${a.last4}? Subscriptions assigned to it will also be removed.`
                      )
                    ) {
                      api.removeAccount(a.id);
                    }
                  }}
                >
                  Remove
                </button>
              )}
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => setAdding(true)}
          className="rounded-[12px] border border-dashed border-[#b8a880] text-taupe min-w-[120px] flex-shrink-0 flex items-center justify-center px-3.5 py-3 font-sans text-[12px] hover:bg-paper-2"
        >
          + Add account
        </button>
      </div>

      <AddAccountModal open={adding} onClose={() => setAdding(false)} onAdd={api.addAccount} />
    </section>
  );
}
