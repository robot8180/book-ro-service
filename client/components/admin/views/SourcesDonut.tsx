import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

type Item = { label: string; value: number };

type Props = {
  items: Item[];
};

const COLORS = ["#0ea5e9", "#6366f1", "#10b981", "#f59e0b", "#94a3b8", "#8b5cf6"];

export default function SourcesDonut({ items }: Props) {
  if (items.length === 0) {
    return <div className="flex h-full items-center justify-center text-sm text-slate-500">No sources in this range yet.</div>;
  }
  const total = items.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex flex-col gap-5">
      <div className="relative mx-auto h-44 w-44">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={items}
              dataKey="value"
              nameKey="label"
              innerRadius="72%"
              outerRadius="100%"
              paddingAngle={2}
              stroke="none"
            >
              {items.map((item, i) => (
                <Cell key={item.label} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <div className="text-xl font-semibold tabular-nums text-slate-900">{total}</div>
            <div className="text-xs text-slate-500">Total</div>
          </div>
        </div>
      </div>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-3 text-sm">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
            <span className="min-w-0 flex-1 truncate text-slate-700">{item.label}</span>
            <span className="tabular-nums text-slate-500">{Math.round((item.value / total) * 100)}%</span>
            <span className="w-10 text-right font-semibold tabular-nums text-slate-900">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
