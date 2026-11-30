import { BookOpenCheck, Lock, ShieldCheck, Clapperboard } from "lucide-react";

export type Phase = "pre" | "post";

interface PhaseTabsProps {
  phase: Phase;
  onChange: (p: Phase) => void;
}

export default function PhaseTabs({ phase, onChange }: PhaseTabsProps) {
  const base =
    "group relative flex h-full min-w-0 items-center overflow-hidden rounded-xl border px-3 py-3 text-right transition-all duration-300 sm:rounded-2xl sm:px-5 sm:py-3.5";

  return (
    <div
      role="tablist"
      aria-label="فازهای یادگیری"
      className="grid w-full grid-cols-2 gap-2 rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface-2)]/75 p-2 sm:gap-2.5"
    >
      {/* ══ فاز ۱ ══ */}
      <button
        role="tab"
        aria-selected={phase === "pre"}
        onClick={() => onChange("pre")}
        className={`${base} ${
          phase === "pre"
            ? "border-amber-500/50 bg-[var(--surface)] shadow-[var(--shadow-sm)]"
            : "border-transparent hover:border-[var(--line-strong)] hover:bg-[var(--surface)]/60"
        }`}
      >
        {phase === "pre" && (
          <span className="pointer-events-none absolute -right-6 -top-8 h-24 w-24 rounded-full bg-amber-400/20 blur-2xl" />
        )}
        <span className="relative flex w-full min-w-0 items-center gap-2.5 sm:gap-3.5">
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-all duration-300 sm:h-11 sm:w-11 ${
              phase === "pre"
                ? "bg-gradient-to-br from-amber-300 to-orange-500 text-[#241703] shadow-[0_3px_12px_rgba(245,158,11,0.38)]"
                : "bg-[var(--surface-3)] text-[var(--muted)] group-hover:text-[var(--ink)]"
            }`}
          >
            <BookOpenCheck size={19} strokeWidth={2.2} className="sm:h-[21px] sm:w-[21px]" />
          </span>

          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5">
              <span className="shrink-0 text-[11px] font-bold tracking-wide text-[var(--muted)] sm:text-xs">
                فاز ۱
              </span>
              <span className="inline-flex min-w-0 items-center gap-1 truncate rounded-full bg-teal-600/15 px-2 py-0.5 text-[10px] font-bold text-teal-700 sm:px-2.5 sm:text-[11px] dark:bg-teal-400/15 dark:text-teal-300">
                <ShieldCheck size={11} strokeWidth={2.6} className="shrink-0" />
                <span className="truncate">بدون اسپویل</span>
              </span>
            </span>
            <span className="mt-1 block truncate text-sm font-extrabold leading-snug text-[var(--ink)] sm:text-base">
              قبل از تماشا
              <span className="hidden font-medium text-[var(--muted)] md:inline"> · آماده‌سازی</span>
            </span>
          </span>
        </span>
      </button>

      {/* ══ فاز ۲ — قفل ══ */}
      <button
        role="tab"
        aria-selected={phase === "post"}
        onClick={() => onChange("post")}
        className={`${base} ${
          phase === "post"
            ? "border-violet-500/45 bg-[var(--surface)] shadow-[var(--shadow-sm)]"
            : "border-transparent hover:border-[var(--line-strong)] hover:bg-[var(--surface)]/60"
        }`}
      >
        {phase === "post" && (
          <span className="pointer-events-none absolute -left-6 -top-8 h-24 w-24 rounded-full bg-violet-500/20 blur-2xl" />
        )}
        <span className="relative flex w-full min-w-0 items-center gap-2.5 sm:gap-3.5">
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-all duration-300 sm:h-11 sm:w-11 ${
              phase === "post"
                ? "bg-gradient-to-br from-violet-400 to-purple-700 text-white shadow-[0_3px_12px_rgba(139,92,246,0.38)]"
                : "bg-[var(--surface-3)] text-[var(--muted)] group-hover:text-[var(--ink)]"
            }`}
          >
            <Lock size={18} strokeWidth={2.2} className="sm:h-[20px] sm:w-[20px]" />
          </span>

          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5">
              <span className="shrink-0 text-[11px] font-bold tracking-wide text-[var(--muted)] sm:text-xs">
                فاز ۲
              </span>
              <span className="inline-flex min-w-0 items-center gap-1 truncate rounded-full bg-violet-600/12 px-2 py-0.5 text-[10px] font-bold text-violet-700 sm:px-2.5 sm:text-[11px] dark:bg-violet-400/15 dark:text-violet-300">
                <Lock size={10} strokeWidth={2.8} className="shrink-0" />
                <span className="truncate sm:hidden">قفل</span>
                <span className="hidden truncate sm:inline">قفل · Coming Soon</span>
              </span>
            </span>
            <span className="mt-1 flex items-center gap-1.5 truncate text-sm font-extrabold leading-snug text-[var(--ink)] sm:text-base">
              <span className="truncate">
                بعد از تماشا
                <span className="hidden font-medium text-[var(--muted)] md:inline"> · کالبدشکافی</span>
              </span>
              <Clapperboard size={14} strokeWidth={2.2} className="hidden shrink-0 text-[var(--muted)] lg:inline" />
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
