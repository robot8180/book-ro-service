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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Overview</h1>
          <p className="text-sm text-slate-500">Figures come from recorded visits on your website.</p>
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 text-sm">
          {RANGES.map((r) => (
            <button
              key={r.key}
              onClick={() => setRange(r.key)}
              className={`rounded-md px-3 py-1.5 font-semibold transition ${
                range === r.key ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Could not load data: {error}</p>}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Unique visitors" value={data?.unique_visitors} />
        <StatCard label="Sessions" value={data?.sessions} />
        <StatCard label="Page views" value={data?.page_views} />
        <StatCard label="Live now" value={data?.live_now} hint="Active in the last 2 minutes" />
        <StatCard label="Leads" value={data?.leads} />
        <StatCard label="Phone calls" value={data?.calls} hint="Call button clicks" />
        <StatCard label="WhatsApp clicks" value={data?.whatsapp} />
        <StatCard label="Conversion rate" value={data ? conversion : undefined} hint="Leads / unique visitors" />
        <StatCard label="Bounce rate" value={data ? `${data.bounce_rate}%` : undefined} hint="Sessions with one page" />
        <StatCard
          label="Avg. session"
          value={data ? formatDuration(data.avg_duration_seconds) : undefined}
          hint="First to last activity"
        />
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
