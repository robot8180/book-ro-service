type StatCardProps = {
  label: string;
  value?: string | number;
  hint?: string;
};

export default function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div>
      {value === undefined ? (
        <div className="mt-3 h-8 w-20 animate-pulse rounded bg-slate-200" />
      ) : (
        <div className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">{value}</div>
      )}
      {hint && <div className="mt-1 text-xs text-slate-500">{hint}</div>}
    </div>
  );
}
