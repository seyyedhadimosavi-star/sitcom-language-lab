import { CheckCircle2, Circle, Lock, RotateCcw, ListChecks, Tv, Users, Sparkles } from "lucide-react";
import { episodeMeta, type CardStatus, type VocabCard } from "../data/cards";

interface SidebarProps {
  cards: VocabCard[];
  comingSoon: number;
  activeId: number;
  onSelect: (id: number) => void;
  onComingSoon: (n: number) => void;
  statusById: Record<number, CardStatus>;
}

export default function Sidebar({ cards, comingSoon, activeId, onSelect, onComingSoon, statusById }: SidebarProps) {
  const learned = cards.filter((c) => statusById[c.id] === "learned").length;
  const review = cards.filter((c) => statusById[c.id] === "review").length;
  const totalSlots = cards.length + comingSoon;

  return (
    <aside className="flex w-full flex-col gap-5 lg:w-[310px] lg:shrink-0">
      {/* ══ پنل اپیزود ══ */}
      <div className="fade-up fade-up-1 group relative h-48 overflow-hidden rounded-[var(--radius)] border border-[var(--line)] shadow-[var(--shadow-md)] lg:h-52">
        <img
          src="/images/malibu.jpg"
          alt="خانهٔ ساحلی مالیبو در غروب — فضای سریال دو و نیم مرد"
          className="absolute inset-0 h-full w-full object-cover object-[50%_38%] transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5" />
        <div className="absolute inset-0 bg-gradient-to-l from-black/45 via-transparent to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-between p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[11px] font-bold tracking-wide text-amber-300 backdrop-blur-md">
              <Tv size={12} strokeWidth={2.5} />
              اپیزود این هفته
            </span>
            <span className="font-mono2 rounded-md bg-black/50 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white/90 backdrop-blur-md" dir="ltr">
              S01 · E01
            </span>
          </div>
          <div>
            <h3 className="text-xl font-black leading-7 text-white drop-shadow sm:text-2xl">{episodeMeta.titleFa}</h3>
            <p className="font-mono2 mt-1 text-[11px] uppercase tracking-[0.18em] text-amber-200/90" dir="ltr">
              {episodeMeta.titleEn}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-white/80">
              <Users size={13} strokeWidth={2.2} className="shrink-0" />
              <span dir="ltr" className="font-mono2 truncate tracking-tight">{episodeMeta.cast.join(" · ")}</span>
            </p>
          </div>
        </div>
      </div>

      {/* ══ لیست کارت‌های قسمت ══ */}
      <div className="panel fade-up fade-up-2 p-5">
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-[var(--ink)]">
            <ListChecks size={18} strokeWidth={2.3} className="text-[var(--accent)]" />
            کارت‌های این قسمت
          </h2>
          <span className="font-mono2 rounded-md bg-[var(--surface-2)] px-2.5 py-1 text-xs font-bold text-[var(--muted)]" dir="ltr">
            {cards.length}/{totalSlots}
          </span>
        </div>

        <ol className="flex flex-col gap-2">
          {/* کارت‌های واقعی */}
          {cards.map((card) => {
            const status = statusById[card.id] ?? "new";
            const active = card.id === activeId;
            return (
              <li key={card.id}>
                <button
                  onClick={() => onSelect(card.id)}
                  aria-current={active ? "true" : undefined}
                  className={`group flex w-full items-center gap-3 rounded-2xl border p-3 text-right transition-all duration-200 ${
                    active
                      ? "border-amber-500/45 bg-[var(--accent-soft)] shadow-[inset_0_0_0_1px_rgba(245,158,11,0.25)]"
                      : "border-transparent hover:border-[var(--line-strong)] hover:bg-[var(--surface-2)]"
                  }`}
                >
                  <span
                    className={`font-display grid h-10 w-10 shrink-0 place-items-center rounded-xl text-base font-black transition-colors ${
                      active ? "bg-gradient-to-br from-amber-300 to-orange-500 text-[#241703]" : "bg-[var(--surface-3)] text-[var(--muted)]"
                    }`}
                  >
                    {card.id}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-[var(--ink)]">{card.persianTitle}</span>
                    <span className="font-mono2 mt-0.5 block truncate text-[10.5px] font-medium tracking-wide text-[var(--muted)]" dir="ltr">
                      {card.idiom}
                    </span>
                  </span>
                  {status === "learned" ? (
                    <CheckCircle2 size={19} strokeWidth={2.2} className="shrink-0 text-green-600 dark:text-green-400" />
                  ) : status === "review" ? (
                    <RotateCcw size={17} strokeWidth={2.4} className="shrink-0 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <Circle size={16} strokeWidth={2} className="shrink-0 text-[var(--muted)] opacity-60" />
                  )}
                </button>
              </li>
            );
          })}

          {/* اسلت‌های «به‌زودی» */}
          {Array.from({ length: comingSoon }, (_, i) => cards.length + i + 1).map((n) => (
            <li key={`soon-${n}`}>
              <button
                onClick={() => onComingSoon(n)}
                className="group flex w-full items-center gap-3 rounded-2xl border border-dashed border-[var(--line-strong)] p-3 text-right transition-colors hover:border-amber-500/40 hover:bg-[var(--surface-2)]"
                aria-label={`کارت ${n} به‌زودی اضافه می‌شود`}
              >
                <span className="font-display grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-base font-black text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
                  {n}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="shimmer mb-2 block h-2.5 w-24 rounded-full" />
                  <span className="shimmer block h-2 w-16 rounded-full opacity-70" />
                </span>
                <span className="flex shrink-0 flex-col items-center gap-0.5 text-[var(--muted)]">
                  <Lock size={14} strokeWidth={2.2} />
                  <span className="text-[10px] font-bold">به‌زودی</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* ══ آمار پیشرفت ══ */}
      <div className="panel fade-up fade-up-3 flex items-center justify-between gap-2 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-green-600/12 text-green-700 dark:bg-green-400/10 dark:text-green-400">
            <CheckCircle2 size={18} strokeWidth={2.2} />
          </span>
          <span>
            <span className="font-mono2 block text-base font-bold leading-5 text-[var(--ink)]" dir="ltr">{learned}</span>
            <span className="text-[11px] font-bold text-[var(--muted)]">یاد گرفتم</span>
          </span>
        </div>
        <div className="h-9 w-px bg-[var(--line)]" />
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-600/12 text-amber-700 dark:bg-amber-400/10 dark:text-amber-400">
            <RotateCcw size={17} strokeWidth={2.3} />
          </span>
          <span>
            <span className="font-mono2 block text-base font-bold leading-5 text-[var(--ink)]" dir="ltr">{review}</span>
            <span className="text-[11px] font-bold text-[var(--muted)]">مرور</span>
          </span>
        </div>
        <div className="h-9 w-px bg-[var(--line)]" />
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet-600/12 text-violet-700 dark:bg-violet-400/10 dark:text-violet-400">
            <Sparkles size={17} strokeWidth={2.2} />
          </span>
          <span>
            <span className="font-mono2 block text-base font-bold leading-5 text-[var(--ink)]" dir="ltr">
              {totalSlots - cards.length}
            </span>
            <span className="text-[11px] font-bold text-[var(--muted)]">در راه</span>
          </span>
        </div>
      </div>
    </aside>
  );
}
