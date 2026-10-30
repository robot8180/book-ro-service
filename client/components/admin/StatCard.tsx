import type { LucideIcon } from "lucide-react";

type Tone = "sky" | "emerald" | "violet" | "amber" | "slate";

type StatCardProps = {
  label: string;
  value?: string | number;
  hint?: string;
  icon?: LucideIcon;
  tone?: Tone;
  size?: "lg" | "sm";
};

const TONE_ICON: Record<Tone, string> = {
  sky: "bg-sky-50 text-sky-600",
  emerald: "bg-emerald-50 text-emerald-600",
  violet: "bg-violet-50 text-violet-600",
  amber: "bg-amber-50 text-amber-600",
  slate: "bg-slate-100 text-slate-600",
};

export default function StatCard({ label, value, hint, icon: Icon, tone = "slate", size = "lg" }: StatCardProps) {
  const big = size === "lg";
  return (
    <div className={`rounded-xl border border-slate-200 bg-white shadow-sm ${big ? "p-5" : "p-4"}`}>
      <div className="flex items-center justify-between gap-3">
        <span className={`font-medium text-slate-500 ${big ? "text-sm" : "text-xs"}`}>{label}</span>
        {Icon && (
          <span className={`grid h-8 w-8 place-items-center rounded-lg ${TONE_ICON[tone]}`}>
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      {value === undefined ? (
        <div className={`mt-3 animate-pulse rounded bg-slate-200 ${big ? "h-8 w-20" : "h-5 w-14"}`} />
      ) : (
        <div
          className={`mt-2 font-semibold tabular-nums tracking-tight text-slate-900 ${big ? "text-2xl" : "text-lg"}`}
        >
          {value}
        </div>
      )}
      {hint && <div className="mt-1 truncate text-xs text-slate-500">{hint}</div>}
    </div>
  );
}
