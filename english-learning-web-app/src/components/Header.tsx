import { Flame, Moon, Sun, Clapperboard } from "lucide-react";

interface HeaderProps {
  dark: boolean;
  onToggleTheme: () => void;
  learned: number;
  total: number;
}

function ProgressRing({ learned, total }: { learned: number; total: number }) {
  const pct = total === 0 ? 0 : learned / total;
  const size = 50;
  const stroke = 4.5;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" title={`پیشرفت فاز ۱: ${learned} از ${total} کارت یاد گرفته شد`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--surface-3)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)" }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fcd34d" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-mono2 absolute text-[11px] font-semibold text-[var(--ink)]" dir="ltr">
        {learned}/{total}
      </span>
    </div>
  );
}

export default function Header({ dark, onToggleTheme, learned, total }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-5xl items-center gap-3 px-4 sm:px-6">
        {/* ── لوگو ── */}
        <a href="#" className="group flex min-w-0 items-center gap-3" aria-label="انگلیسی با دو و نیم مرد">
          <div className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-600 shadow-[0_4px_18px_rgba(245,158,11,0.45),inset_0_1px_0_rgba(255,255,255,0.6)] transition-transform duration-300 group-hover:rotate-[-3deg] group-hover:scale-105">
            <span className="font-display text-[1.4rem] font-black leading-none text-[#241703]">2½</span>
            <span className="pointer-events-none absolute -left-3 top-0 h-full w-6 rotate-[24deg] bg-white/25 blur-[6px]" />
          </div>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-base font-extrabold tracking-tight text-[var(--ink)] sm:text-lg">
              انگلیسی با <span className="text-[var(--accent)]">«دو و نیم مرد»</span>
            </span>
            <span className="font-mono2 mt-0.5 hidden text-[10.5px] font-medium uppercase tracking-[0.16em] text-[var(--muted)] sm:block" dir="ltr">
              Two &amp; a Half Men · Study Lab
            </span>
          </span>
        </a>

        <div className="flex-1" />

        {/* ── فلیم استریک ── */}
        <div
          className="hidden items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 py-1.5 pe-3.5 ps-2.5 sm:flex"
          title="۷ روز متوالی مطالعه — استریکت را نشکن!"
        >
          <Flame size={17} strokeWidth={2.4} className="text-orange-500" fill="currentColor" fillOpacity={0.25} />
          <span className="font-mono2 text-xs font-bold text-orange-600 dark:text-orange-400" dir="ltr">
            7
          </span>
          <span className="text-xs font-bold text-orange-700/85 dark:text-orange-300/85">روز</span>
        </div>

        {/* ── برچسب اپیزود (دسکتاپ) ── */}
        <div className="hidden items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] py-1.5 pe-3.5 ps-2.5 lg:flex">
          <Clapperboard size={16} strokeWidth={2.2} className="text-[var(--muted)]" />
          <span
            className="font-mono2 text-xs font-semibold text-[var(--ink-2)]"
            dir="ltr"
            title="Twanging Your Magic Clanger"
            aria-label="S08E06 — Twanging Your Magic Clanger"
          >
            S08E06
          </span>
        </div>

        {/* ── رینگ پیشرفت ── */}
        <ProgressRing learned={learned} total={total} />

        {/* ── سوییچ تم ── */}
        <button
          onClick={onToggleTheme}
          className="icon-btn relative h-11 w-11 overflow-hidden"
          aria-label={dark ? "تغییر به حالت روشن" : "تغییر به حالت تیره"}
          title={dark ? "حالت روشن" : "حالت تیره"}
        >
          <span
            className={`absolute inset-0 grid place-items-center transition-all duration-500 ${
              dark ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-6 rotate-90 opacity-0"
            }`}
          >
            <Sun size={20} strokeWidth={2} className="text-amber-300" />
          </span>
          <span
            className={`absolute inset-0 grid place-items-center transition-all duration-500 ${
              dark ? "translate-y-6 -rotate-90 opacity-0" : "translate-y-0 rotate-0 opacity-100"
            }`}
          >
            <Moon size={20} strokeWidth={2} className="text-indigo-900" fill="currentColor" fillOpacity={0.15} />
          </span>
        </button>
      </div>
      {/* نوار پیشرفت سراسری زیر هدر */}
      <div className="h-[3px] w-full bg-[var(--surface-3)]">
        <div
          className="h-full bg-gradient-to-l from-amber-300 via-amber-500 to-orange-600 transition-all duration-700 ease-out"
          style={{ width: `${total === 0 ? 0 : (learned / total) * 100}%` }}
        />
      </div>
    </header>
  );
}
