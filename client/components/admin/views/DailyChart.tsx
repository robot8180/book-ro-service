type Props = {
  points: { day: string; views: number }[];
};

export default function DailyChart({ points }: Props) {
  if (points.length === 0) return <p className="text-sm text-slate-500">No page views in this range yet.</p>;
  const max = Math.max(...points.map((p) => p.views), 1);
  return (
    <div className="flex h-48 items-end gap-2">
      {points.map((p) => (
        <div key={p.day} className="flex h-full flex-1 flex-col justify-end gap-2" title={`${p.day}: ${p.views}`}>
          <div
            className="w-full rounded-t-md bg-gradient-to-t from-sky-500 to-indigo-400 transition-all duration-500"
            style={{ height: `${Math.max((p.views / max) * 100, 4)}%` }}
          />
          <span className="truncate text-center text-[10px] text-slate-500">{p.day.slice(5)}</span>
        </div>
      ))}
    </div>
  );
}
