import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Hook گفتار با Web Speech API
 * بهترین صدای انگلیسی (en-US ترجیحاً) را پیدا می‌کند و
 * با نرخ کمی کندتر برای یادگیری تلفظ پخش می‌کند.
 */

export type SpeakResult = "ok" | "unsupported";

export function useSpeech(onError?: (kind: SpeakResult) => void) {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  const pickVoice = useCallback(() => {
    if (!supported) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    const preferred = [
      "Google US English",
      "Samantha",
      "Alex",
      "Microsoft Aria",
      "Microsoft Jenny",
      "Daniel",
      "Google UK English Female",
      "Google UK English Male",
    ];
    for (const name of preferred) {
      const v = voices.find((x) => x.name === name);
      if (v) return v;
    }
    return voices.find((v) => /^en[-_]US/i.test(v.lang)) ?? voices.find((v) => /^en/i.test(v.lang)) ?? null;
  }, [supported]);

  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const load = () => {
      voiceRef.current = pickVoice();
    };
    load();
    synth.addEventListener?.("voiceschanged", load);
    return () => {
      synth.removeEventListener?.("voiceschanged", load);
      synth.cancel();
    };
  }, [supported, pickVoice]);

  const speak = useCallback(
    (text: string, id: string, rate = 0.92) => {
      if (!supported) {
        onError?.("unsupported");
        return;
      }
      const synth = window.speechSynthesis;
      // اگر همین آیتم در حال پخش است → قطع کن (toggle)
      if (speakingId === id) {
        synth.cancel();
        setSpeakingId(null);
        return;
      }
      synth.cancel();
      if (!voiceRef.current) voiceRef.current = pickVoice();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = voiceRef.current?.lang ?? "en-US";
      if (voiceRef.current) utter.voice = voiceRef.current;
      utter.rate = rate;
      utter.pitch = 1;
      utter.onend = () => setSpeakingId((cur) => (cur === id ? null : cur));
      utter.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
      setSpeakingId(id);
      synth.speak(utter);
    },
    [supported, speakingId, pickVoice, onError]
  );

  const stop = useCallback(() => {
    if (supported) window.speechSynthesis.cancel();
    setSpeakingId(null);
  }, [supported]);

  return { speak, stop, speakingId, supported };
}
