import { useState } from "react";
import { Modal } from "./Modal";
import type { Account } from "../state/types";

const COLORS = [
  "#ff6900",
  "#0075eb",
  "#006fcf",
  "#1a4d3a",
  "#6e1c1c",
  "#3a2418",
  "#9b51e0",
  "#10a37f",
];

export function AddAccountModal({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (a: Omit<Account, "id">) => void;
}) {
  const [name, setName] = useState("");
  const [last4, setLast4] = useState("");
  const [color, setColor] = useState(COLORS[0]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !/^\d{4}$/.test(last4)) return;
    onAdd({ name: name.trim(), last4, color });
    setName("");
    setLast4("");
    setColor(COLORS[0]);
    onClose();
  }

  const valid = !!name.trim() && /^\d{4}$/.test(last4);

  return (
    <Modal open={open} onClose={onClose} title="Add a bank account">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <div className="label-sm mb-1.5">Name</div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="ING"
            className="w-full px-3 py-2 rounded-md border border-hairline bg-white font-sans text-[14px] text-ink focus:outline-none focus:border-oxblood"
            autoFocus
          />
        </label>

        <label className="block">
          <div className="label-sm mb-1.5">Last 4 digits</div>
          <input
            type="text"
            inputMode="numeric"
            maxLength={4}
            value={last4}
            onChange={(e) => setLast4(e.target.value.replace(/\D/g, "").slice(0, 4))}
            placeholder="4421"
            className="w-full px-3 py-2 rounded-md border border-hairline bg-white font-sans text-[14px] text-ink tabular-nums focus:outline-none focus:border-oxblood"
          />
        </label>

        <div>
          <div className="label-sm mb-1.5">Accent color</div>
          <div className="flex gap-2 flex-wrap">
            {COLORS.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setColor(c)}
                className="w-7 h-7 rounded-full border-2 transition-transform"
                style={{
                  background: c,
                  borderColor: color === c ? "#2b1d12" : "transparent",
                  transform: color === c ? "scale(1.1)" : "scale(1)",
                }}
                aria-label={`Color ${c}`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-2 justify-end pt-1">
          <button type="button" onClick={onClose} className="pill-btn-outline">
            Cancel
          </button>
          <button
            type="submit"
            disabled={!valid}
            className="pill-btn bg-oxblood text-cream border border-oxblood hover:bg-[#8a2424] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Add account
          </button>
        </div>
      </form>
    </Modal>
  );
}
