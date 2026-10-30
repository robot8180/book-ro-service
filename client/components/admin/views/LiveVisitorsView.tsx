import { useEffect, useMemo, useState } from "react";
import { loadLiveVisitors, type ActivityItem, type LiveSession } from "@/lib/admin-data";
import AdminPanel from "../AdminPanel";
import StatCard from "../StatCard";
import LiveVisitorRow from "./LiveVisitorRow";

const REFRESH_MS = 10_000;

type Data = {
  sessions: LiveSession[];
  views: ActivityItem[];
  events: ActivityItem[];
};

export default function LiveVisitorsView() {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = () =>
      loadLiveVisitors()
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
  }, []);

  const activity = useMemo(() => {
    const map = new Map<string, ActivityItem[]>();
    for (const item of [...(data?.views ?? []), ...(data?.events ?? [])]) {
      const list = map.get(item.session_id) ?? [];
      list.push(item);
      map.set(item.session_id, list);
    }
    for (const list of map.values()) {
      list.sort((a, b) => b.created_at.localeCompare(a.created_at));
    }
    return map;
  }, [data]);

  const sessions = data?.sessions ?? [];
  const returning = sessions.filter((s) => s.is_returning).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-3 text-2xl font-extrabold text-slate-900">
          Live Visitors
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Updates every 10 seconds
          </span>
        </h1>
        <p className="text-sm text-slate-500">Visitors active in the last 2 minutes. Inactive visitors drop off automatically.</p>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Could not load data: {error}</p>}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard label="Visitors online" value={data?.sessions.length} />
        <StatCard label="Returning" value={data ? returning : undefined} />
        <StatCard label="New" value={data ? sessions.length - returning : undefined} />
      </div>

      <AdminPanel title="Current visitors">
        {data && sessions.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-500">No visitors online right now.</p>
        )}
        {sessions.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="py-2 font-semibold">Visitor</th>
                  <th className="py-2 font-semibold">Current page</th>
                  <th className="py-2 font-semibold">Source</th>
                  <th className="py-2 font-semibold">Device</th>
                  <th className="py-2 font-semibold">Pages</th>
                  <th className="py-2 font-semibold">CTA clicks</th>
                  <th className="py-2 font-semibold">Last activity</th>
                </tr>
              </thead>
              <tbody>
                {sessions.map((s) => (
                  <LiveVisitorRow
                    key={s.id}
                    session={s}
                    activity={activity.get(s.id) ?? []}
                    open={openId === s.id}
                    onToggle={() => setOpenId(openId === s.id ? null : s.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminPanel>
    </div>
  );
}
