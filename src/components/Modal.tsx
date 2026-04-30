import { useEffect } from "react";

export function Modal({
  open,
  onClose,
  children,
  title,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: "rgba(28,20,16,0.55)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] bg-paper-2 rounded-card border border-hairline"
        style={{ boxShadow: "0 30px 60px -20px rgba(28,20,16,0.45)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="px-6 pt-5 pb-3 border-b border-hairline">
            <div className="label-sm">N2S</div>
            <h3 className="font-serif text-[20px] mt-1 text-ink">{title}</h3>
          </div>
        )}
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
