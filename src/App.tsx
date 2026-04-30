import { useEffect, useState } from "react";
import { useAppState } from "./state/useAppState";
import { TopBar } from "./components/TopBar";
import { HeroOutflow } from "./components/HeroOutflow";
import { SubscriptionList } from "./components/SubscriptionList";
import { MonthlyReview } from "./components/MonthlyReview";
import { AccountsStrip } from "./components/AccountsStrip";
import { currentYearMonth } from "./lib/format";

export default function App() {
  const api = useAppState();
  const [reviewSignal, setReviewSignal] = useState(0);

  useEffect(() => {
    const ym = currentYearMonth();
    if (api.state.subscriptions.length === 0) return;
    if (api.state.lastReviewedMonth !== ym) {
      setReviewSignal((s) => s + 1);
      api.acknowledgeReview();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen w-full flex justify-center px-4 py-8 sm:py-10">
      <main
        className="w-full max-w-[720px] bg-paper text-ink rounded-lg"
        style={{ padding: "28px 30px 40px" }}
      >
        <TopBar onOpenReview={() => setReviewSignal((s) => s + 1)} />
        <HeroOutflow subscriptions={api.state.subscriptions} />
        <SubscriptionList api={api} />
        <MonthlyReview api={api} scrollSignal={reviewSignal} />
        <AccountsStrip api={api} />
      </main>
    </div>
  );
}
