type Tone = "sky" | "emerald" | "violet" | "amber" | "slate";

type StatCardProps = {
  label: string;
  value?: string | number;
  hint?: string;
  tone?: Tone;
  size?: "lg" | "sm";
};

const TONE_BAR: Record<Tone, string> = {
  sky: "bg-sky-500",
  emerald: "bg-emerald-500",
  violet: "bg-violet-500",
  amber: "bg-amber-500",
  slate: "bg-slate-300",
};

export default function StatCard({ label, value, hint, tone = "slate", size = "lg" }: StatCardProps) {
  const big = size === "lg";
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <span className={`absolute inset-x-0 top-0 h-1 ${TONE_BAR[tone]}`} />
      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{label}</div>
      {value === undefined ? (
        <div className={`mt-3 animate-pulse rounded bg-slate-200 ${big ? "h-9 w-24" : "h-6 w-16"}`} />
      ) : (
        <div
          className={`mt-2 font-extrabold tracking-tight text-slate-900 ${big ? "text-3xl" : "text-xl"}`}
        >
          {value}
        </div>
      )}
      {hint && <div className="mt-1 text-xs text-slate-500">{hint}</div>}
    </div>
  );
}
