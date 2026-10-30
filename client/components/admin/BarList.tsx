type Item = { label: string; value: number };

type Props = {
  items: Item[];
  emptyText?: string;
};

export default function BarList({ items, emptyText = "No data in this range yet." }: Props) {
  if (items.length === 0) return <p className="text-sm text-slate-500">{emptyText}</p>;
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.label}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="truncate pr-3 text-slate-700">{item.label}</span>
            <span className="font-semibold tabular-nums text-slate-900">{item.value}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-500"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
