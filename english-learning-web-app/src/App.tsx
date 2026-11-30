import { useCallback, useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import {
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  CheckCircle2,
  Undo2,
  Info,
  Tv,
  Heart,
} from "lucide-react";

import Header from "./components/Header";
import PhaseTabs, { type Phase } from "./components/PhaseTabs";
import Sidebar from "./components/Sidebar";
import FlashCard from "./components/FlashCard";
import DetailSections from "./components/DetailSections";
import Phase2Locked from "./components/Phase2Locked";
import Toast, { type ToastData } from "./components/Toast";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useSpeech } from "./hooks/useSpeech";
import { COMING_SOON_COUNT, studyCards, type CardStatus } from "./data/cards";

const faNum = (n: number) => n.toLocaleString("fa-IR");

export default function App() {
  /* ── تم ── */
  const [dark, setDark] = useLocalStorage<boolean>("tah-theme-dark", true);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);

  /* ── فاز فعال ── */
  const [phase, setPhase] = useState<Phase>("pre");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [phase]);

  /* ── وضعیت کارت‌ها (localStorage) ── */
  const [statusById, setStatusById] = useLocalStorage<Record<number, CardStatus>>("tah-card-status", {});
  const [activeCardId, setActiveCardId] = useState<number>(studyCards[0]?.id ?? 1);
  const activeCard = studyCards.find((c) => c.id === activeCardId) ?? studyCards[0];

  const totalCards = studyCards.length;
  const learnedCount = studyCards.filter((c) => statusById[c.id] === "learned").length;

  /* ── توست ── */
  const [toast, setToast] = useState<ToastData | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const notify = useCallback((message: string, tone: "ok" | "info" = "ok") => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, tone });
    toastTimer.current = window.setTimeout(() => setToast(null), 3000);
  }, []);

  /* ── گفتار ── */
  const { speak, speakingId } = useSpeech(
    useCallback(() => notify("مرورگر شما پخش صدا را پشتیبانی نمی‌کند", "info"), [notify])
  );

  /* ── ثبت ارزیابی کارت ── */
  const rateCard = useCallback(
    (cardId: number, next: CardStatus) => {
      setStatusById((prev) => ({ ...prev, [cardId]: next }));
      if (next === "learned") {
        const colors = ["#fbbf24", "#f59e0b", "#2dd4bf", "#a78bfa", "#fda4af", "#fffdf5"];
        confetti({ particleCount: 110, spread: 85, origin: { y: 0.72 }, colors, disableForReducedMotion: true });
        window.setTimeout(
          () => confetti({ particleCount: 60, spread: 120, startVelocity: 32, origin: { y: 0.6 }, colors, disableForReducedMotion: true }),
          220
        );
        notify(`آفرین! کارت شمارهٔ ${faNum(cardId)} در حافظهٔ بلندمدتت جا شد`, "ok");
      } else if (next === "review") {
        notify(`باشه — کارت شمارهٔ ${faNum(cardId)} به فهرست «نیاز به مرور» رفت`, "info");
      } else {
        notify("وضعیت کارت پاک شد؛ دوباره از نو یاد بگیر", "info");
      }
    },
    [setStatusById, notify]
  );

  const comingSoon = useCallback(
    (n: number) => notify(`کارت شمارهٔ ${faNum(n)} در راه است — فعلاً کارت ۱ آمادهٔ مطالعه است`, "info"),
    [notify]
  );

  const activeStatus: CardStatus = statusById[activeCard.id] ?? "new";

  return (
    <div dir="rtl" className="relative min-h-screen overflow-x-clip text-[var(--ink)]">
      <div className="ambient" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <Header dark={dark} onToggleTheme={() => setDark((v) => !v)} learned={learnedCount} total={totalCards} />

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 pb-10 pt-5 sm:px-6 sm:pt-6">
        {/* ══ انتخاب فاز ══ */}
        <PhaseTabs phase={phase} onChange={setPhase} />

        {phase === "pre" ? (
          <>
            {/* ══ نوار راهنمای فاز ۱ ══ */}
            <div className="fade-up flex flex-wrap items-center gap-x-3.5 gap-y-2 px-1">
              <p className="flex items-center gap-2 text-sm font-extrabold text-[var(--ink-2)]">
                <span className="grid h-6 w-6 place-items-center rounded-md bg-amber-400 font-mono2 text-xs font-black text-amber-950">۱</span>
                آماده‌سازی قبل از تماشا
                <span className="font-mono2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]" dir="ltr">
                  Spoiler-Free
                </span>
              </p>
              <span className="hidden h-1 w-1 rounded-full bg-[var(--line-strong)] sm:block" />
              <p className="hidden items-center gap-1.5 text-xs font-semibold text-teal-700 sm:flex dark:text-teal-300">
                <ShieldCheck size={15} strokeWidth={2.4} />
                هیچ جزئیاتی از داستان و شوخی‌ها لو نمی‌رود
              </p>
              <p className="ms-auto hidden items-center gap-1.5 text-xs font-medium text-[var(--muted)] xl:flex">
                <Info size={14} strokeWidth={2.3} />
                روی کارت بزن تا ورق بخورد؛ روی معادل‌ها بزن تا کپی شوند
              </p>
            </div>

            {/* ══ گرید اصلی: سایدبار + کارت ══ */}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
              <Sidebar
                cards={studyCards}
                comingSoon={COMING_SOON_COUNT}
                activeId={activeCardId}
                onSelect={setActiveCardId}
                onComingSoon={comingSoon}
                statusById={statusById}
              />

              <section className="flex min-w-0 flex-1 flex-col gap-5" aria-label="کارت یادگیری">
                <FlashCard
                  key={activeCard.id}
                  card={activeCard}
                  status={activeStatus}
                  onRate={(s) => rateCard(activeCard.id, s)}
                  speak={speak}
                  speakingId={speakingId}
                  notify={notify}
                />

                {/* ══ ردیف اقدام زیر کارت ══ */}
                <div className="fade-up fade-up-2 flex flex-wrap items-center gap-2.5">
                  <button
                    disabled
                    title="کارت قبلی وجود ندارد"
                    className="btn btn-ghost cursor-not-allowed px-5 py-3 text-sm opacity-35"
                  >
                    <ChevronRight size={17} strokeWidth={2.4} />
                    قبلی
                  </button>

                  {activeStatus === "learned" ? (
                    <div className="flex flex-1 items-center justify-center gap-2.5 rounded-2xl border border-emerald-500/40 bg-emerald-500/[0.09] px-5 py-3">
                      <CheckCircle2 size={20} strokeWidth={2.3} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
                        این کارت را بلدی — برو تماشا کن و برگرد!
                      </p>
                      <button
                        onClick={() => rateCard(activeCard.id, "new")}
                        title="بازگرداندن به حالت «یاد نگرفته»"
                        className="ms-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-emerald-500/30 text-emerald-700 transition-colors hover:bg-emerald-500/15 dark:text-emerald-300"
                        aria-label="بازگرداندن وضعیت کارت"
                      >
                        <Undo2 size={16} strokeWidth={2.3} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => rateCard(activeCard.id, "learned")}
                      className="btn btn-primary flex-1 justify-center px-6 py-3.5 text-sm sm:text-base"
                    >
                      <CheckCircle2 size={20} strokeWidth={2.5} />
                      بلدم! کارت {faNum(activeCard.id)} را ثبت کن
                    </button>
                  )}

                  <button
                    onClick={() => comingSoon(2)}
                    title="کارت ۲ به‌زودی"
                    className="btn btn-ghost px-5 py-3 text-sm"
                  >
                    بعدی
                    <ChevronLeft size={17} strokeWidth={2.4} />
                  </button>
                </div>

                {/* ══ کالبدشکافی کامل (آکوردئون‌ها) ══ */}
                <DetailSections key={`details-${activeCard.id}`} card={activeCard} speak={speak} speakingId={speakingId} notify={notify} />
              </section>
            </div>
          </>
        ) : (
          /* ══ فاز ۲ — قفل ══ */
          <Phase2Locked onBackToPhase1={() => setPhase("pre")} notify={notify} />
        )}
      </main>

      {/* ══ فوتر ══ */}
      <footer className="relative z-10 border-t border-[var(--line)] bg-[var(--surface)]/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2.5 px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-right">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]">
            ساخته شده با <Heart size={13} strokeWidth={2.5} className="text-rose-500" fill="currentColor" fillOpacity={0.35} /> برای هواداران
            <span className="font-bold text-[var(--ink-2)]">«دو و نیم مرد»</span>
          </p>
          <p className="font-mono2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--muted)]" dir="ltr">
            Two and a Half Men · S01E01 · Spoiler-Free Study
          </p>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]">
            <Tv size={13} strokeWidth={2.3} />
            دیالوگ‌ها و تلفظ‌ها بر اساس متن اصلی سریال
          </p>
        </div>
      </footer>

      <Toast toast={toast} />
    </div>
  );
}
