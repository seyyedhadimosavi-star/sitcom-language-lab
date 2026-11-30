import { useState, type FormEvent } from "react";
import {
  Lock,
  Landmark,
  Laugh,
  Trophy,
  BellRing,
  CheckCircle2,
  Mail,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface Teaser {
  icon: LucideIcon;
  faTitle: string;
  enTitle: string;
  desc: string;
  rows: string[];
  accent: string;
  chip: string;
}

const teasers: Teaser[] = [
  {
    icon: Landmark,
    faTitle: "ارجاعات فرهنگی",
    enTitle: "Cultural References",
    desc: "هر شوخی ریشه‌دار در فرهنگ آمریکا — از برندها و تبلیغات تا سیاست، ورزش و تلویزیون.",
    rows: ["برندها و محصولات", "طنزهای تلویزیونی و سینما", "ارجاعات سیاسی و ورزشی"],
    accent: "from-sky-400/25 to-blue-600/25",
    chip: "text-sky-600 dark:text-sky-300 border-sky-500/30 bg-sky-500/10",
  },
  {
    icon: Laugh,
    faTitle: "رمزگشایی شوخی‌ها و ایهام‌ها",
    enTitle: "Jokes & Wordplay",
    desc: "چرا آن جمله خنده‌دار بود؟ بازی با کلمات، ایهام و دوپهلوگویی — خط‌به‌خط کالبدشکافی می‌شوند.",
    rows: ["بازی با کلمات (Puns)", "ایهام و شوخی‌های دوپهلو", "ترجمهٔ طنز و چیزهایی که گم می‌شوند"],
    accent: "from-amber-400/25 to-orange-600/25",
    chip: "text-amber-700 dark:text-amber-300 border-amber-500/30 bg-amber-500/10",
  },
  {
    icon: Trophy,
    faTitle: "کوییز نهایی",
    enTitle: "Final Quiz",
    desc: "۱۰ سوال سرعتی بعد از تماشا؛ با کسب نمرهٔ کامل، نشان «سردبیر دیالوگ» را در پروفایلت می‌گیری.",
    rows: ["۱۰ سؤال چندگزینه‌ای", "تایمر ۳۰ ثانیه‌ای", "نشان افتخار «سردبیر دیالوگ»"],
    accent: "from-violet-400/25 to-purple-700/25",
    chip: "text-violet-700 dark:text-violet-300 border-violet-500/30 bg-violet-500/10",
  },
];

interface Phase2LockedProps {
  onBackToPhase1: () => void;
  notify: (message: string, tone?: "ok" | "info") => void;
}

export default function Phase2Locked({ onBackToPhase1, notify }: Phase2LockedProps) {
  const [email, setEmail] = useLocalStorage<string>("tah-notify-email", "");
  const [draft, setDraft] = useState("");
  const registered = email.length > 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = draft.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      notify("لطفاً یک ایمیل معتبر وارد کن", "info");
      return;
    }
    setEmail(value);
    notify("ثبت شد! بعد از انتشار فاز ۲ خبرت می‌کنیم", "ok");
  };

  return (
    <div className="fade-up flex w-full flex-col gap-5">
      {/* ══ هیروی قفل‌شده ══ */}
      <section className="relative overflow-hidden rounded-[var(--radius)] border border-violet-500/25 shadow-[var(--shadow-md)]">
        <img
          src="/images/malibu.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover object-[50%_45%] opacity-55 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#12081f]/95 via-[#160b28]/80 to-[#12081f]/35" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,5,20,0.55)_100%)]" />

        <div className="relative flex flex-col items-center gap-5 px-6 py-10 text-center sm:py-12">
          {/* قفل در حلقهٔ درخشان */}
          <div className="float-y relative">
            <div className="absolute inset-0 -m-5 rounded-full bg-violet-500/25 blur-2xl" />
            <div className="relative grid h-20 w-20 place-items-center rounded-3xl border border-violet-400/40 bg-gradient-to-br from-violet-500/35 to-purple-800/35 shadow-[0_0_50px_rgba(139,92,246,0.35),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md">
              <Lock size={34} strokeWidth={1.8} className="text-violet-200" />
            </div>
          </div>

          <div className="max-w-xl">
            <p className="font-mono2 text-[11px] font-bold uppercase tracking-[0.28em] text-violet-300/90">
              Phase 02 · Post-Watch Deconstruction
            </p>
            <h2 className="mt-2 text-2xl font-black leading-snug text-white sm:text-3xl">
              کالبدشکافی <span className="text-violet-300">بعد از تماشا</span>
            </h2>
            <p className="mx-auto mt-2.5 max-w-lg text-sm font-medium leading-7 text-violet-100/80">
              این بخش عمداً قفل است تا تجربهٔ اولین تماشا — شوخی‌ها، ایهام‌ها و غافلگیری‌ها — برایت تازه بماند.
              پس از دیدن قسمت، همین‌جا باز می‌شود.
            </p>
          </div>

          {/* پیشرفت باز شدن */}
          <div className="w-full max-w-sm">
            <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-violet-200/85">
              <span>باز شدن فاز ۲</span>
              <span className="font-mono2" dir="ltr">0 / 3</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[4%] rounded-full bg-gradient-to-l from-violet-300 to-purple-500" />
            </div>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-violet-200/70">
              <ShieldCheck size={14} strokeWidth={2.4} />
              بدون اسپویل — قول می‌دهیم
            </p>
          </div>
        </div>
      </section>

      {/* ══ سه بلیت «به‌زودی» ══ */}
      <div className="grid gap-4 sm:grid-cols-3">
        {teasers.map((t) => (
          <article
            key={t.enTitle}
            className="group relative flex flex-col overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/30 sm:p-6"
          >
            {/* مهر «قفل» چرخان */}
            <span className="font-mono2 pointer-events-none absolute -right-6 top-4 rotate-[-14deg] rounded-md border border-dashed border-violet-500/45 bg-violet-500/10 px-7 py-0.5 text-[10px] font-black uppercase tracking-[0.25em] text-violet-500/80 dark:text-violet-300/80">
              LOCKED
            </span>

            <span className={`grid h-12 w-12 place-items-center rounded-2xl border bg-gradient-to-br ${t.accent} ${t.chip}`}>
              <t.icon size={22} strokeWidth={2} />
            </span>
            <h3 className="mt-3 text-base font-extrabold leading-6 text-[var(--ink)]">{t.faTitle}</h3>
            <p className="font-mono2 mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]" dir="ltr">
              {t.enTitle}
            </p>
            <p className="mt-2 text-xs font-medium leading-6 text-[var(--ink-2)]">{t.desc}</p>

            {/* ردیف‌های تارشدهٔ محتوا */}
            <ul className="mt-3.5 flex flex-col gap-2 border-t border-[var(--line)] pt-3">
              {t.rows.map((row, i) => (
                <li key={i} className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-2)]">
                  <Lock size={11} strokeWidth={2.6} className="shrink-0 text-[var(--muted)]" />
                  <span className="select-none blur-[3px] transition-all duration-300 group-hover:blur-[2px]">{row}</span>
                </li>
              ))}
            </ul>

            <span className="mt-auto flex items-center justify-between gap-2 pt-4">
              <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] font-extrabold ${t.chip}`}>
                <Sparkles size={11} strokeWidth={2.6} />
                Coming Soon
              </span>
              <span className="font-mono2 text-[10px] font-bold uppercase text-[var(--muted)]" dir="ltr">
                After S01E01
              </span>
            </span>
          </article>
        ))}
      </div>

      {/* ══ ثبت ایمیل برای خبردار شدن ══ */}
      <div className="panel flex flex-col items-center gap-4 p-5 sm:flex-row sm:justify-between sm:gap-6 sm:p-6">
        <div className="flex items-center gap-3.5 text-center sm:text-right">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-600/12 text-violet-700 dark:bg-violet-400/12 dark:text-violet-300">
            <BellRing size={22} strokeWidth={2} />
          </span>
          <span>
            <p className="text-sm font-extrabold text-[var(--ink)] sm:text-base">اولین نفری باش که خبردار می‌شود</p>
            <p className="mt-1 text-xs font-medium text-[var(--muted)]">
              به‌محض باز شدن فاز ۲، یک ایمیل کوتاه برایت می‌فرستیم. همین.
            </p>
          </span>
        </div>

        {registered ? (
          <p className="flex shrink-0 items-center gap-2 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 size={18} strokeWidth={2.3} />
            ثبت شد:
            <span className="font-mono2 max-w-[190px] truncate text-xs" dir="ltr">{email}</span>
          </p>
        ) : (
          <form onSubmit={submit} className="flex w-full max-w-sm shrink-0 items-center gap-2.5">
            <label className="relative flex-1">
              <Mail size={16} strokeWidth={2.2} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="email"
                inputMode="email"
                dir="ltr"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="you@example.com"
                aria-label="ایمیل شما"
                className="h-12 w-full rounded-xl border border-[var(--line-strong)] bg-[var(--surface-2)] pl-3.5 pr-10 text-left font-mono2 text-xs text-[var(--ink)] outline-none transition-all placeholder:text-[var(--muted)] focus:border-violet-500/60 focus:bg-[var(--surface)] focus:ring-2 focus:ring-violet-500/25"
              />
            </label>
            <button type="submit" className="btn h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 px-5 text-sm font-extrabold text-white shadow-[0_6px_20px_rgba(139,92,246,0.4)] hover:brightness-110">
              خبرم کن
            </button>
          </form>
        )}
      </div>

      {/* ══ بازگشت به فاز ۱ ══ */}
      <button
        onClick={onBackToPhase1}
        className="group mx-auto flex items-center gap-2 rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] px-6 py-3.5 text-sm font-extrabold text-[var(--ink-2)] transition-all hover:border-amber-500/50 hover:text-[var(--accent-strong)] dark:hover:text-amber-300"
      >
        برگرد به فاز ۱ — کارت‌ها را مرور کن
        <ArrowRight size={17} strokeWidth={2.4} className="transition-transform duration-300 group-hover:-translate-x-1" />
      </button>
    </div>
  );
}
