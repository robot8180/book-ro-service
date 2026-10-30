import { useEffect, useState } from "react";
import { loadOverview, type Overview, type Range } from "@/lib/admin-data";
import StatCard from "../StatCard";
import AdminPanel from "../AdminPanel";
import BarList from "../BarList";
import DailyChart from "./DailyChart";

const REFRESH_MS = 30_000;

const RANGES: { key: Range; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "7d", label: "Last 7 days" },
  { key: "30d", label: "Last 30 days" },
];

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}m ${s.toString().padStart(2, "0")}s`;
}

export default function OverviewView() {
  const [range, setRange] = useState<Range>("7d");
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = () =>
      loadOverview(range)
        .then((d) => {
          if (!cancelled) {
            setData(d);
            setError(null);
          }
        })
        .catch((e: Error) => !cancelled && setError(e.message));
    run();
    const timer = window.setInterval(run, REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [range]);

  const conversion =
    data && data.unique_visitors > 0 ? `${((data.leads / data.unique_visitors) * 100).toFixed(1)}%` : "-";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Live data
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">Overview</h1>
          <p className="text-sm text-slate-500">Figures come from recorded visits on your website.</p>
        </div>
        <div className="inline-flex rounded-xl bg-white p-1 text-sm shadow-sm ring-1 ring-slate-200">
          {RANGES.map((r) => (
            <button
              key={r.key}
              onClick={() => setRange(r.key)}
              className={`rounded-lg px-3.5 py-1.5 font-semibold transition ${
                range === r.key ? "bg-slate-900 text-white shadow" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Could not load data: {error}</p>}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard tone="sky" label="Unique visitors" value={data?.unique_visitors} />
        <StatCard tone="emerald" label="Leads" value={data?.leads} hint={`Conversion ${conversion}`} />
        <StatCard tone="violet" label="Live now" value={data?.live_now} hint="Active in the last 2 minutes" />
        <StatCard tone="amber" label="Page views" value={data?.page_views} hint={`${data?.sessions ?? "-"} sessions`} />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        <StatCard size="sm" label="Phone calls" value={data?.calls} />
        <StatCard size="sm" label="WhatsApp" value={data?.whatsapp} />
        <StatCard size="sm" label="Conversion" value={data ? conversion : undefined} />
        <StatCard size="sm" label="Bounce rate" value={data ? `${data.bounce_rate}%` : undefined} />
        <StatCard size="sm" label="Avg. session" value={data ? formatDuration(data.avg_duration_seconds) : undefined} />
        <StatCard size="sm" label="Sessions" value={data?.sessions} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AdminPanel title="Page views over time">
            <DailyChart points={data?.daily ?? []} />
          </AdminPanel>
        </div>
        <AdminPanel title="Traffic sources">
          <BarList items={toItems(data?.traffic)} />
        </AdminPanel>
        <AdminPanel title="Devices">
          <BarList items={toItems(data?.devices)} />
        </AdminPanel>
        <AdminPanel title="Top pages">
          <BarList items={(data?.top_pages ?? []).map((p) => ({ label: p.path, value: p.views }))} />
        </AdminPanel>
        <AdminPanel title="Top CTA buttons">
          <BarList
            items={(data?.top_ctas ?? []).map((c) => ({ label: c.label || c.name, value: c.clicks }))}
          />
        </AdminPanel>
      </div>
    </div>
  );
}

function toItems(record?: Record<string, number>) {
  return Object.entries(record ?? {})
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
}
