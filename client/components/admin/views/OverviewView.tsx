import { useEffect, useState } from "react";
import { Activity, CheckCircle2, Target, Users } from "lucide-react";
import { loadOverview, type Overview, type Range } from "@/lib/admin-data";
import StatCard from "../StatCard";
import AdminPanel from "../AdminPanel";
import BarList from "../BarList";
import type { ModuleKey } from "../modules";
import TrafficChart from "./TrafficChart";
import SourcesDonut from "./SourcesDonut";
import RecentLeadsPanel from "./RecentLeadsPanel";
import LiveActivityPanel from "./LiveActivityPanel";

const REFRESH_MS = 30_000;

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}m ${s.toString().padStart(2, "0")}s`;
}

type Props = {
  range: Range;
  onNavigate: (key: ModuleKey) => void;
};

export default function OverviewView({ range, onNavigate }: Props) {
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
      <div>
        <div className="flex items-center gap-2 text-xs font-medium text-emerald-600">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          Live data
        </div>
        <h1 className="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">Welcome back, Admin.</h1>
        <p className="mt-1 text-sm text-slate-500">Here is what's happening with your website today.</p>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Could not load data: {error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} tone="sky" label="Total visitors" value={data?.unique_visitors} hint={data ? `${data.sessions} sessions` : undefined} />
        <StatCard icon={Activity} tone="emerald" label="Live visitors" value={data?.live_now} hint="Active in the last 2 minutes" />
        <StatCard icon={Target} tone="violet" label="Total leads" value={data?.leads} hint="Booking form submissions" />
        <StatCard icon={CheckCircle2} tone="amber" label="Conversion rate" value={conversion} hint="Leads divided by unique visitors" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        <StatCard size="sm" label="Page views" value={data?.page_views} />
        <StatCard size="sm" label="Phone calls" value={data?.calls} />
        <StatCard size="sm" label="WhatsApp" value={data?.whatsapp} />
        <StatCard size="sm" label="Bounce rate" value={data ? `${data.bounce_rate}%` : undefined} />
        <StatCard size="sm" label="Avg. session" value={data ? formatDuration(data.avg_duration_seconds) : undefined} />
        <StatCard size="sm" label="Sessions" value={data?.sessions} />
      </div>

      <div className="grid gap-4 lg:grid-cols-10">
        <div className="lg:col-span-7">
          <AdminPanel title="Traffic overview" description="Page views per day">
            <TrafficChart points={data?.daily ?? []} />
          </AdminPanel>
        </div>
        <div className="lg:col-span-3">
          <AdminPanel title="Traffic sources" description="Where visitors arrive from">
            <SourcesDonut items={toItems(data?.traffic)} />
          </AdminPanel>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <RecentLeadsPanel onNavigate={onNavigate} />
        </div>
        <div className="lg:col-span-2">
          <LiveActivityPanel onNavigate={onNavigate} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <AdminPanel title="Top performing pages" description="Most viewed pages">
          <BarList items={(data?.top_pages ?? []).map((p) => ({ label: p.path, value: p.views }))} />
        </AdminPanel>
        <AdminPanel title="CTA performance" description="Clicks on calls, WhatsApp and buttons">
          <BarList
            items={(data?.top_ctas ?? []).map((c) => ({ label: c.label || c.name, value: c.clicks }))}
            emptyText="No CTA clicks in this range yet."
          />
        </AdminPanel>
        <AdminPanel title="Device breakdown" description="Visits by device type">
          <BarList items={toItems(data?.devices)} />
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
