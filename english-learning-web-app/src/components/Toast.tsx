import { CheckCircle2, Info } from "lucide-react";
export interface ToastData {
  id: number;
  message: string;
  tone?: "ok" | "info";
}

export default function Toast({ toast }: { toast: ToastData | null }) {
  if (!toast) return null;
  const Icon = toast.tone === "info" ? Info : CheckCircle2;
  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className="toast-in fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-white/10 bg-[#1d1c22] px-5 py-3 text-sm font-semibold text-amber-100 shadow-2xl shadow-black/40"
      dir="rtl"
    >
      <Icon size={18} strokeWidth={2.2} className="shrink-0 text-amber-400" />
      <span className="whitespace-nowrap">{toast.message}</span>
    </div>
  );
}
