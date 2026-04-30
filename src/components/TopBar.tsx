export function TopBar({ onOpenReview }: { onOpenReview: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <div className="font-serif text-[24px] tracking-[-0.5px] text-ink">
        N<span className="italic text-oxblood">2</span>S
      </div>
      <button className="pill-btn-outline" onClick={onOpenReview}>
        Monthly review
      </button>
    </div>
  );
}
