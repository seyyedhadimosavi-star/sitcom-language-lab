import { useState, type ReactNode } from "react";
import {
  ChevronDown,
  Landmark,
  Braces,
  Volume2,
  Languages,
  MessagesSquare,
  Copy,
  Check,
  Lightbulb,
  ArrowLeft,
  GraduationCap,
  CircleDot,
} from "lucide-react";
import type { VocabCard } from "../data/cards";

const faNum = (n: number) => n.toLocaleString("fa-IR");

/* ── هایلایت جمله‌های انگلیسی ── */
function HL({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <span className="hl">{text.slice(idx, idx + highlight.length)}</span>
      {text.slice(idx + highlight.length)}
    </>
  );
}

interface AccItemProps {
  id: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
  open: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
}

function AccItem({ id, icon, title, subtitle, open, onToggle, children }: AccItemProps) {
  return (
    <div className={`acc-item panel overflow-hidden ${open ? "open" : ""}`}>
      <button
        onClick={() => onToggle(id)}
        aria-expanded={open}
        aria-controls={`acc-${id}`}
        className="flex w-full items-center gap-3.5 p-5 text-right transition-colors hover:bg-[var(--surface-2)]/60"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-[var(--accent-strong)] dark:text-amber-400">
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.95rem] font-extrabold text-[var(--ink)]">{title}</span>
          <span className="mt-0.5 block truncate text-xs font-medium text-[var(--muted)]">{subtitle}</span>
        </span>
        <ChevronDown size={20} strokeWidth={2.3} className="acc-chevron shrink-0 text-[var(--muted)]" />
      </button>
      <div className="acc-body" id={`acc-${id}`} role="region">
        <div className="acc-inner">
          <div className="border-t border-[var(--line)] p-5 pt-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

interface DetailSectionsProps {
  card: VocabCard;
  speak: (text: string, id: string, rate?: number) => void;
  speakingId: string | null;
  notify: (message: string, tone?: "ok" | "info") => void;
}

export default function DetailSections({ card, speak, speakingId, notify }: DetailSectionsProps) {
  const [open, setOpen] = useState<string[]>(["origin"]);
  const [copiedIdx, setCopiedIdx] = useState<string | null>(null);

  const toggle = (id: string) => setOpen((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const isSpeaking = (id: string) => speakingId === id;

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(key);
      notify("در حافظه کپی شد", "ok");
      window.setTimeout(() => setCopiedIdx(null), 1500);
    } catch {
      notify("کپی ممکن نشد", "info");
    }
  };

  const roleColor: Record<string, string> = {
    aux: "text-amber-600 dark:text-amber-400",
    verb: "text-teal-700 dark:text-teal-300",
    idiom: "text-rose-700 dark:text-rose-300",
    rest: "text-[var(--ink)]",
  };
  const roleDotColor: Record<string, string> = {
    aux: "bg-amber-500",
    verb: "bg-teal-500",
    idiom: "bg-rose-500",
    rest: "bg-[var(--muted)]",
  };
  const grammarLegend =
    card.grammar.legend ??
    [
      { role: "aux" as const, label: "فعل کمکی + ing" },
      { role: "verb" as const, label: "ضمیر ملکی" },
      { role: "idiom" as const, label: "«teeth» ثابت است" },
    ];
  const tableHeaders = card.grammar.tableHeaders ?? {
    subject: "فاعل",
    possessive: "ضمیر ملکی",
    example: "Example",
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between px-1">
        <p className="text-xs font-extrabold tracking-wide text-[var(--muted)]">
          کالبدشکافی کامل کارت <span className="text-[var(--accent)]">#{faNum(card.id)}</span>
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(["origin", "grammar", "pronunciation", "equivalents", "examples"])}
            className="text-xs font-bold text-[var(--accent-strong)] hover:underline dark:text-amber-400"
          >
            باز کردن همه
          </button>
          <span className="text-[var(--muted)]">·</span>
          <button onClick={() => setOpen([])} className="text-xs font-bold text-[var(--muted)] hover:underline">
            بستن همه
          </button>
        </div>
      </div>

      {/* ── ۱) ریشهٔ اصطلاح ── */}
      <AccItem
        id="origin"
        icon={<Landmark size={20} strokeWidth={2.1} />}
        title="ریشه و کاربرد اصطلاح"
        subtitle="از شکل اولیه تا کاربرد امروزی"
        open={open.includes("origin")}
        onToggle={toggle}
      >
        <p className="text-sm font-medium leading-7 text-[var(--ink-2)]">{card.origin}</p>
        <ol className="mt-4 flex flex-col gap-0">
          {card.originTimeline.map((step, i) => (
            <li key={i} className="relative flex items-start gap-3 pb-3.5 last:pb-0">
              {/* خط عمودی تایم‌لاین */}
              {i < card.originTimeline.length - 1 && (
                <span className="absolute right-[6.5px] top-5 h-full w-px bg-[var(--line-strong)]" aria-hidden="true" />
              )}
              <CircleDot
                size={15}
                strokeWidth={2.5}
                className={`relative z-10 mt-1 shrink-0 ${step.current ? "text-amber-500" : "text-[var(--muted)]"}`}
                fill={step.current ? "rgba(245,158,11,0.25)" : "transparent"}
              />
              <span className="min-w-0">
                <span className={`font-mono2 text-xs font-bold uppercase tracking-wider ${step.current ? "text-amber-600 dark:text-amber-400" : "text-[var(--muted)]"}`}>
                  {step.era}
                </span>
                <span className={`mt-0.5 block text-sm leading-6 ${step.current ? "font-bold text-[var(--ink)]" : "text-[var(--ink-2)]"}`}>
                  {step.text}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </AccItem>

      {/* ── ۲) ساختار گرامری ── */}
      <AccItem
        id="grammar"
        icon={<Braces size={20} strokeWidth={2.1} />}
        title="ساختار گرامری"
        subtitle="ساختار جمله و نقش اجزای آن"
        open={open.includes("grammar")}
        onToggle={toggle}
      >
        {/* جملهٔ تجزیه‌شده */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] px-5 py-4 text-center" dir="ltr">
          <p className="font-display text-xl font-bold leading-snug sm:text-2xl">
            {card.grammar.patternParts.map((p, i) => (
              <span key={i} className={roleColor[p.role]}>
                {p.text}
              </span>
            ))}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-semibold text-[var(--muted)]" dir="rtl">
            {grammarLegend.map((item) => (
              <span key={item.role} className="flex items-center gap-1.5">
                <i className={`h-2.5 w-2.5 rounded-full ${roleDotColor[item.role]}`} />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-3.5 flex items-start gap-2 text-sm font-medium leading-7 text-[var(--ink-2)]">
          <GraduationCap size={17} strokeWidth={2.2} className="mt-1 shrink-0 text-[var(--muted)]" />
          {card.grammar.noteFa}
        </p>

        {/* جدول تطبیق ضمیر */}
        <div className="mt-3 overflow-x-auto rounded-2xl border border-[var(--line)]">
          <table className="w-full min-w-[440px] text-center text-sm">
            <thead>
              <tr className="bg-[var(--surface-2)] text-xs uppercase tracking-wider text-[var(--muted)]">
                <th className="px-3 py-2.5 font-extrabold">{tableHeaders.subject}</th>
                <th className="px-3 py-2.5 font-extrabold">{tableHeaders.possessive}</th>
                <th className="px-3 py-2.5 text-left font-extrabold" dir="ltr">{tableHeaders.example}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {card.grammar.possessiveTable.map((row) => (
                <tr key={row.subject} className="bg-[var(--surface)] transition-colors hover:bg-[var(--surface-2)]/60">
                  <td className="font-mono2 px-3 py-2.5 font-bold text-[var(--ink-2)]" dir="ltr">{row.subject}</td>
                  <td className="font-mono2 px-3 py-2.5 font-bold text-teal-700 dark:text-teal-300" dir="ltr">{row.possessive}</td>
                  <td className="font-mono2 px-3 py-2.5 text-left text-xs text-[var(--muted)] sm:text-sm" dir="ltr">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 rounded-2xl border border-teal-600/25 bg-teal-600/[0.07] px-4 py-3 text-sm font-medium leading-7 text-teal-800 dark:border-teal-400/20 dark:bg-teal-400/[0.06] dark:text-teal-200/90">
          {card.grammar.extraFa}
        </p>
      </AccItem>

      {/* ── ۳) تلفظ و هم‌تلفظ‌ها ── */}
      <AccItem
        id="pronunciation"
        icon={<Volume2 size={20} strokeWidth={2.1} />}
        title={`تلفظ: ${card.pronunciation.word} ${card.pronunciation.ipa}`}
        subtitle={
          card.pronunciation.homophones.length > 1
            ? `هم‌تلفظ با ${card.pronunciation.homophones[1].word} — تفاوت فقط در املاست`
            : "تلفظ اصطلاح کلیدی"
        }
        open={open.includes("pronunciation")}
        onToggle={toggle}
      >
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] p-5 sm:flex-row sm:justify-center sm:gap-6">
          {card.pronunciation.homophones.length > 0 ? (
            card.pronunciation.homophones.map((h, i) => (
              <div key={h.word} className="flex items-center gap-3.5">
                <button
                  onClick={() => speak(h.word, `homo-${h.word}`, 0.8)}
                  className={`group flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border transition-all duration-200 ${
                    isSpeaking(`homo-${h.word}`)
                      ? "speaking border-amber-500/60 bg-amber-400/20 text-amber-600 dark:text-amber-300"
                      : "border-[var(--line-strong)] bg-[var(--surface)] text-[var(--accent-strong)] hover:border-amber-500/50 dark:text-amber-400"
                  }`}
                  aria-label={`پخش تلفظ ${h.word}`}
                >
                  <Volume2 size={22} strokeWidth={2.1} />
                  <span className="font-mono2 mt-1 text-xs font-bold" dir="ltr">{h.word}</span>
                </button>
                <div className="max-w-[150px]">
                  <p className="font-mono2 text-sm font-bold text-[var(--ink-2)]" dir="ltr">{h.ipa}</p>
                  <p className="mt-0.5 text-xs leading-5 text-[var(--muted)]">{h.fa}</p>
                </div>
                {i < card.pronunciation.homophones.length - 1 && (
                  <span className="font-display mx-1 hidden text-2xl font-black text-[var(--muted)] sm:block">=</span>
                )}
              </div>
            ))
          ) : (
            <div className="flex items-center gap-3.5">
              <button
                onClick={() => speak(card.pronunciation.word, `homo-${card.pronunciation.word}`, 0.8)}
                className={`group flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border transition-all duration-200 ${
                  isSpeaking(`homo-${card.pronunciation.word}`)
                    ? "speaking border-amber-500/60 bg-amber-400/20 text-amber-600 dark:text-amber-300"
                    : "border-[var(--line-strong)] bg-[var(--surface)] text-[var(--accent-strong)] hover:border-amber-500/50 dark:text-amber-400"
                }`}
                aria-label={`پخش تلفظ ${card.pronunciation.word}`}
              >
                <Volume2 size={22} strokeWidth={2.1} />
                <span className="font-mono2 mt-1 text-xs font-bold" dir="ltr">{card.pronunciation.word}</span>
              </button>
              <div className="max-w-[150px]">
                <p className="font-mono2 text-sm font-bold text-[var(--ink-2)]" dir="ltr">{card.pronunciation.ipa}</p>
                <p className="mt-0.5 text-xs leading-5 text-[var(--muted)]">عبارت کلیدی</p>
              </div>
            </div>
          )}
        </div>

        <p className="mt-3.5 text-sm font-medium leading-7 text-[var(--ink-2)]">{card.pronunciation.noteFa}</p>

        {/* نکتهٔ تلفظ /θ/ */}
        <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/[0.08] px-4 py-3">
          <Lightbulb size={18} strokeWidth={2.2} className="mt-1 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="text-sm font-medium leading-7 text-amber-900 dark:text-amber-200/90">{card.pronunciation.tipFa}</p>
        </div>

        {/* دشوارخوانی نمایشی */}
        <div className="mt-3 flex items-center gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5">
          <button
            onClick={() => speak(card.pronunciation.tongueTwister, "twister", 0.85)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--ink)] text-[var(--bg)] transition-transform hover:scale-105"
            aria-label="پخش دشوارخوانی"
          >
            <Volume2 size={18} strokeWidth={2.3} />
          </button>
          <div className="min-w-0">
            <p className="font-mono2 text-sm font-bold leading-6 text-[var(--ink)]" dir="ltr">
              <HL
                text={card.pronunciation.tongueTwister}
                highlight={card.pronunciation.tongueTwisterHighlight ?? card.pronunciation.word}
              />
            </p>
            <p className="mt-0.5 text-xs text-[var(--muted)]">{card.pronunciation.tongueTwisterFa}</p>
          </div>
        </div>
      </AccItem>

      {/* ── ۴) معادل‌های فارسی ── */}
      <AccItem
        id="equivalents"
        icon={<Languages size={20} strokeWidth={2.1} />}
        title="معادل‌های فارسی"
        subtitle="روی هر معادل بزن — کپی می‌شود"
        open={open.includes("equivalents")}
        onToggle={toggle}
      >
        {/* روزمره و استاندارد */}
        <p className="flex items-center gap-2 text-xs font-extrabold tracking-wide text-teal-700 dark:text-teal-300">
          <span className="h-2 w-2 rounded-full bg-teal-500" />
          روزمره و استاندارد
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {card.equivalents.standard.map((eq, i) => {
            const key = `std-${i}`;
            return (
              <button
                key={key}
                onClick={() => copyText(eq, key)}
                title="کپی این معادل"
                className="group flex items-center gap-2 rounded-xl border border-teal-600/25 bg-teal-600/[0.07] px-3.5 py-2.5 text-sm font-bold leading-5 text-teal-900 transition-all hover:border-teal-500/50 hover:bg-teal-600/[0.12] dark:border-teal-400/20 dark:bg-teal-400/[0.07] dark:text-teal-100 dark:hover:border-teal-400/40"
              >
                {eq}
                {copiedIdx === key ? (
                  <Check size={14} strokeWidth={3} className="text-teal-600 dark:text-teal-300" />
                ) : (
                  <Copy size={14} strokeWidth={2.2} className="opacity-40 transition-opacity group-hover:opacity-90" />
                )}
              </button>
            );
          })}
        </div>

        {/* محاوره‌ای و کوچه‌بازاری */}
        <p className="mt-4 flex items-center gap-2 text-xs font-extrabold tracking-wide text-rose-700 dark:text-rose-300">
          <span className="h-2 w-2 rounded-full bg-rose-500" />
          محاوره‌ای و کوچه‌بازاری
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {card.equivalents.colloquial.map((eq, i) => {
            const key = `col-${i}`;
            return (
              <button
                key={key}
                onClick={() => copyText(eq, key)}
                title="کپی این معادل"
                className="group flex items-center gap-2 rounded-xl border border-rose-600/25 bg-rose-600/[0.06] px-3.5 py-2.5 text-sm font-bold leading-5 text-rose-900 transition-all hover:border-rose-500/50 hover:bg-rose-600/[0.11] dark:border-rose-400/20 dark:bg-rose-400/[0.06] dark:text-rose-100 dark:hover:border-rose-400/40"
              >
                {eq}
                {copiedIdx === key ? (
                  <Check size={14} strokeWidth={3} className="text-rose-600 dark:text-rose-300" />
                ) : (
                  <Copy size={14} strokeWidth={2.2} className="opacity-40 transition-opacity group-hover:opacity-90" />
                )}
              </button>
            );
          })}
        </div>
        {card.relatedIdioms && card.relatedIdioms.length > 0 && (
          <p className="mt-4 text-sm font-medium leading-7 text-[var(--ink-2)]">
            اصطلاحات هم‌خانواده: {card.relatedIdioms.map((related, i) => (
              <span key={related.idiom}>
                {i > 0 && " · "}
                {related.idiom}
                {related.ipa ? ` ${related.ipa}` : ""} — {related.meaningFa}
              </span>
            ))}
          </p>
        )}
        <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
          <ArrowLeft size={13} strokeWidth={2.4} />
          وقتی معادل‌ها را بلد باشی، شنیدن این اصطلاح در دیالوگ‌ها خودکار می‌شود.
        </p>
      </AccItem>

      {/* ── ۵) مثال‌های کاربردی ── */}
      <AccItem
        id="examples"
        icon={<MessagesSquare size={20} strokeWidth={2.1} />}
        title="مثال‌های کاربردی"
        subtitle="دو جملهٔ واقعی — هرکدام با ترجمه و پخش صوتی"
        open={open.includes("examples")}
        onToggle={toggle}
      >
        <ol className="flex flex-col gap-3">
          {card.examples.map((ex, i) => (
            <li key={i} className="group flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-2)]/60 p-4 transition-colors hover:border-[var(--line-strong)]">
              <span className="font-display grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--ink)] text-sm font-black text-[var(--bg)]">
                {faNum(i + 1)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-en text-[0.95rem] font-semibold leading-7 text-[var(--ink)]" dir="ltr" lang="en">
                  <HL text={ex.en} highlight={ex.highlight} />
                </p>
                <p className="mt-2 border-r-2 border-amber-500/50 pr-3 text-sm font-medium leading-6 text-[var(--muted)]">
                  {ex.fa}
                </p>
              </div>
              <button
                onClick={() => speak(ex.en, `example-${card.id}-${i}`, 0.92)}
                aria-label={`پخش مثال ${faNum(i + 1)}`}
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-all ${
                  isSpeaking(`example-${card.id}-${i}`)
                    ? "speaking border-amber-500/60 bg-amber-400/20 text-amber-600 dark:text-amber-300"
                    : "border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-amber-500/50 hover:text-[var(--accent-strong)] dark:hover:text-amber-300"
                }`}
              >
                <Volume2 size={17} strokeWidth={2.2} />
              </button>
            </li>
          ))}
        </ol>
      </AccItem>
    </div>
  );
}
