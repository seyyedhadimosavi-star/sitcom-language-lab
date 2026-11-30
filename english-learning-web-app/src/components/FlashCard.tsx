import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Languages,
  Lightbulb,
  MousePointerClick,
  Quote,
  RotateCcw,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import type { CardStatus, VocabCard } from "../data/cards";

/** هایلایت یک عبارت داخل جمله — بدون شکستن کلمه‌ها */
function HighlightedSentence({ sentence, highlight }: { sentence: string; highlight: string }) {
  const idx = sentence.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) return <>{sentence}</>;
  return (
    <>
      {sentence.slice(0, idx)}
      <span className="hl">{sentence.slice(idx, idx + highlight.length)}</span>
      {sentence.slice(idx + highlight.length)}
    </>
  );
}

/** آیکون موج‌های صوتی متحرک هنگام پخش */
function EqBars() {
  return (
    <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="eq-bar w-[3px] rounded-full bg-current"
          style={{ height: "100%", animationDelay: `${i * 0.13}s`, animationDuration: "0.8s" }}
        />
      ))}
    </span>
  );
}

interface FlashCardProps {
  card: VocabCard;
  status: CardStatus;
  onRate: (next: CardStatus) => void;
  speak: (text: string, id: string, rate?: number) => void;
  speakingId: string | null;
  notify: (message: string, tone?: "ok" | "info") => void;
}

export default function FlashCard({ card, status, onRate, speak, speakingId, notify }: FlashCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  const sid = (kind: string) => `${kind}-${card.id}`;
  const isSpeaking = (kind: string) => speakingId === sid(kind);
  const pronunciationWords =
    card.pronunciation.homophones.length > 0
      ? card.pronunciation.homophones.map((item) => item.word)
      : [card.pronunciation.word];

  const copyIdiom = async () => {
    try {
      await navigator.clipboard.writeText(card.idiom);
      setCopied(true);
      notify("اصطلاح در حافظه کپی شد", "ok");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      notify("کپی ممکن نشد — دستی انتخابش کن!", "info");
    }
  };

  return (
    <div className={`flip-scene h-[690px] w-full select-none sm:h-[600px] ${flipped ? "is-flipped" : ""}`}>
      <div className="flip-inner">
        {/* ═══════════ روی کارت ═══════════ */}
        <div
          className="flip-face film-frame flex flex-col border border-[var(--line-strong)] p-6 shadow-[var(--shadow-md)] sm:p-7"
          style={{ background: "var(--card-front)" }}
          role="button"
          tabIndex={0}
          aria-label="ورق زدن کارت — دیدن معنی"
          onClick={() => setFlipped(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped(true);
            }
          }}
        >
          {/* بالا: متا */}
          <div className="relative z-10 flex flex-wrap items-center gap-2">
            <span className="font-display grid h-9 w-9 place-items-center rounded-xl bg-[var(--ink)] text-base font-black text-[var(--bg)]">
              {card.id.toLocaleString("fa-IR")}
            </span>
            <span className="chip chip-gold">
              <Languages size={13} strokeWidth={2.4} />
              {card.category}
            </span>
            <span className="chip" dir="ltr">
              {card.level} · {card.minutes.toLocaleString("fa-IR")} دقیقه
            </span>
            <span className="flex-1" />
            <span className="chip chip-teal" title="هیچ نکته‌ای از داستان سریال در این کارت نیست">
              <ShieldCheck size={14} strokeWidth={2.6} />
              بدون اسپویل
            </span>
          </div>

          {/* وسط: عنوان + جمله هدف */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 py-4 text-center sm:gap-5">
            <div>
              <p className="font-mono2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--muted)]" dir="ltr">
                {card.englishTitle}
              </p>
              <h1 className="mt-1.5 text-3xl font-black leading-tight text-[var(--ink)] sm:text-[2.35rem]">
                {card.persianTitle}
              </h1>
              <div className="mx-auto mt-2.5 flex items-center justify-center gap-2.5 text-[var(--muted)]">
                <span className="h-px w-10 bg-[var(--line-strong)]" />
                <Quote size={14} strokeWidth={2.4} className="opacity-70" />
                <span className="h-px w-10 bg-[var(--line-strong)]" />
              </div>
            </div>

            {/* جمله هدف */}
            <div className="w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)]/85 px-5 py-5 shadow-[var(--shadow-sm)] backdrop-blur-sm sm:px-7 sm:py-6">
              <p className="mb-2 flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                جملهٔ هدف <span className="text-[var(--accent)]">· Target Sentence</span>
              </p>
              <p
                className="font-display text-2xl font-black leading-snug text-[var(--ink)] sm:text-[1.95rem]"
                dir="ltr"
                lang="en"
              >
                <HighlightedSentence sentence={card.targetSentence} highlight={card.sentenceHighlight} />
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  speak(card.targetSentence, sid("sentence"), 0.95);
                }}
                aria-label="پخش تلفظ جمله با صدای انگلیسی"
                className={`mx-auto mt-4 flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-bold transition-all duration-200 ${
                  isSpeaking("sentence")
                    ? "speaking border-amber-500/60 bg-amber-400/20 text-amber-700 dark:text-amber-300"
                    : "border-[var(--line-strong)] bg-[var(--surface-2)] text-[var(--ink-2)] hover:border-amber-500/50 hover:text-[var(--accent-strong)] dark:hover:text-amber-300"
                }`}
              >
                {isSpeaking("sentence") ? <EqBars /> : <Volume2 size={17} strokeWidth={2.3} />}
                <span>{isSpeaking("sentence") ? "در حال پخش…" : "بشنو"}</span>
              </button>
            </div>
          </div>

          {/* پایین: راهنمای ورق زدن */}
          <div className="relative z-10 flex flex-col items-center gap-2">
            <span className="flex h-10 w-10 animate-pulse items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface-2)] text-[var(--muted)]">
              <MousePointerClick size={19} strokeWidth={2} />
            </span>
            <p className="text-xs font-bold text-[var(--muted)]">برای دیدن معنی و کاربرد، کارت را ورق بزن</p>
          </div>
        </div>

        {/* ═══════════ پشت کارت ═══════════ */}
        <div
          className="flip-face flip-back flex flex-col overflow-y-auto border border-amber-500/20 p-6 text-amber-50 shadow-[var(--shadow-md)] sm:p-7"
          style={{ background: "var(--card-back)" }}
        >
          {/* هالهٔ طلایی */}
          <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />

          <div className="relative flex items-center justify-between gap-2">
            <p className="font-mono2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-500/90">
              <ScanFace size={14} strokeWidth={2.2} />
              پشت کارت · معنی و کاربرد
            </p>
            <button
              onClick={() => setFlipped(false)}
              className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-amber-100/85 transition-colors hover:bg-white/10 hover:text-amber-100"
            >
              <RotateCcw size={13} strokeWidth={2.4} />
              بازگشت
            </button>
          </div>

          {/* معنی واقعی */}
          <div className="relative mt-4">
            <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-300/90">
              <Sparkles size={13} strokeWidth={2.4} />
              معنی واقعی و کاربرد
            </p>
            <p className="mt-1.5 text-sm font-medium leading-7 text-amber-50/95 sm:text-[0.95rem]">
              {card.actualMeaning}
            </p>
            {card.tone && (
              <p className="mt-2 text-sm font-medium leading-7 text-amber-50/95 sm:text-[0.95rem]">
                لحن و حس‌وحال: {card.tone}
              </p>
            )}
          </div>

          {/* گرید: تحت‌اللفظی + اصطلاح کلیدی */}
          <div className="relative mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 sm:col-span-2">
              <p className="text-[11px] font-extrabold tracking-wide text-white/45">معنی تحت‌اللفظی</p>
              <p className="mt-1.5 text-sm font-semibold leading-6 text-amber-100/95">«{card.literalMeaning}»</p>
            </div>
            <div className="rounded-2xl border border-amber-500/25 bg-amber-400/[0.07] p-3.5 sm:col-span-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-extrabold tracking-wide text-amber-400/90">اصطلاح کلیدی</p>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={copyIdiom}
                    aria-label="کپی اصطلاح"
                    className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-amber-100/75 transition-colors hover:text-amber-200"
                  >
                    {copied ? <Check size={14} strokeWidth={3} /> : <Copy size={14} strokeWidth={2.2} />}
                  </button>
                  <button
                    onClick={() => speak(card.idiom, sid("idiom"), 0.85)}
                    aria-label="پخش تلفظ اصطلاح"
                    className="grid h-8 w-8 place-items-center rounded-lg border border-amber-500/30 bg-amber-400/15 text-amber-300 transition-all hover:bg-amber-400/25"
                  >
                    <Volume2 size={15} strokeWidth={2.4} />
                  </button>
                </div>
              </div>
              <p className="font-display mt-1.5 text-base font-bold leading-6 text-amber-200 sm:text-lg" dir="ltr" lang="en">
                {card.idiom}
              </p>
              <p className="font-mono2 mt-1 text-xs font-medium text-white/45" dir="ltr">
                {card.idiomIpa}
              </p>
            </div>
          </div>

          {/* تلفظ اصطلاح */}
          <div className="relative mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
            <p className="text-[11px] font-extrabold tracking-wide text-white/50">تلفظ</p>
            <p className="font-mono2 text-sm font-semibold text-teal-300" dir="ltr">
              {card.pronunciation.word} {card.pronunciation.ipa}
            </p>
            {card.pronunciation.homophones.slice(1).map((homophone) => (
              <span key={homophone.word} className="text-xs font-medium text-white/65">
                هم‌تلفظ با <b className="text-amber-200">{homophone.word}</b> ({homophone.fa})
              </span>
            ))}
            <div className="mr-auto flex items-center gap-2">
              {pronunciationWords.map((word) => (
                <button
                  key={word}
                  onClick={() => speak(word, sid(word), 0.8)}
                  className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono2 text-xs font-bold text-amber-100/90 transition-all hover:border-amber-500/40 hover:text-amber-200"
                  dir="ltr"
                >
                  <Volume2 size={12} strokeWidth={2.6} className={isSpeaking(word) ? "text-amber-400" : ""} />
                  {word}
                </button>
              ))}
            </div>
          </div>

          {/* دکمه‌های ارزیابی */}
          <div className="relative mt-auto pt-4">
            <p className="mb-2 text-center text-[11px] font-bold text-white/55">
              چطور بود؟ پیشرفتت روی همین دستگاه ذخیره می‌شود
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => onRate("review")}
                className={`btn justify-center border px-4 py-3 text-sm font-extrabold backdrop-blur-sm ${
                  status === "review"
                    ? "border-amber-400/60 bg-amber-400/25 text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.2)]"
                    : "border-white/15 bg-white/5 text-amber-100/85 hover:border-amber-400/40 hover:bg-amber-400/10"
                }`}
              >
                <RotateCcw size={17} strokeWidth={2.4} />
                نیاز به مرور دارم
              </button>
              <button
                onClick={() => onRate("learned")}
                className={`btn justify-center px-4 py-3 text-sm font-extrabold ${
                  status === "learned"
                    ? "border border-emerald-400/60 bg-emerald-400/25 text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.25)]"
                    : "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:border-emerald-400/60 hover:bg-emerald-500/25"
                }`}
              >
                <CheckCircle2 size={17} strokeWidth={2.4} />
                یاد گرفتم!
              </button>
            </div>
            {status !== "new" && (
              <button
                onClick={() => onRate("new")}
                className="mx-auto mt-2 flex items-center gap-1.5 text-xs font-semibold text-white/45 transition-colors hover:text-white/75"
              >
                <Lightbulb size={12} strokeWidth={2.2} />
                پاک‌کردن وضعیت و شروع دوباره
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
