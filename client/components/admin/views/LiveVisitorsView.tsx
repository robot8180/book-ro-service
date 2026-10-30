import { useEffect, useMemo, useState } from "react";
import { loadLiveVisitors, type ActivityItem, type LiveSession } from "@/lib/admin-data";
import AdminPanel from "../AdminPanel";
import StatCard from "../StatCard";
import { SearchInput, SortTh, TablePagination, useTable } from "../table";
import LiveVisitorRow from "./LiveVisitorRow";

const REFRESH_MS = 10_000;
const CTA_EVENTS = new Set(["call_click", "whatsapp_click", "link_click", "button_click"]);

type Data = {
  sessions: LiveSession[];
  views: ActivityItem[];
  events: ActivityItem[];
};

export default function LiveVisitorsView() {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sessions;
    return sessions.filter((s) =>
      [s.visitor_id ?? s.id, s.last_path ?? s.landing_page ?? "", s.source ?? "", s.device_type ?? ""].some((v) =>
        v.toLowerCase().includes(q),
      ),
    );
  }, [sessions, query]);

  const accessors = useMemo<Record<string, (s: LiveSession) => string | number>>(() => {
    const countOf = (s: LiveSession) => (activity.get(s.id) ?? []).filter((a) => !a.name).length;
    const ctaOf = (s: LiveSession) =>
      (activity.get(s.id) ?? []).filter((a) => a.name && CTA_EVENTS.has(a.name)).length;
    return {
      visitor: (s) => s.visitor_id ?? s.id,
      page: (s) => s.last_path ?? s.landing_page ?? "/",
      source: (s) => s.source ?? "Direct",
      pages: countOf,
      ctas: ctaOf,
      last: (s) => s.last_seen,
    };
  }, [activity]);

  const { rows, controls } = useTable(filtered, accessors, { key: "last", dir: "desc" }, 10);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">Live Visitors</h1>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/15">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Updates every 10 seconds
          </span>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Visitors active in the last 2 minutes. Inactive visitors drop off automatically.
        </p>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Could not load data: {error}</p>}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard label="Visitors online" value={data ? sessions.length : undefined} />
        <StatCard label="Returning" value={data ? returning : undefined} />
        <StatCard label="New" value={data ? sessions.length - returning : undefined} />
      </div>

      <AdminPanel
        title="Current visitors"
        description={`${filtered.length} of ${sessions.length} shown`}
        padded={false}
        action={<SearchInput value={query} onChange={setQuery} placeholder="Search visitor, page or source" />}
      >
        {data && sessions.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-slate-500">No visitors online right now.</p>
        )}
        {data && sessions.length > 0 && filtered.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-slate-500">No visitors match this search.</p>
        )}
        {rows.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/60">
                <tr>
                  <SortTh label="Visitor" sortKey="visitor" table={controls} />
                  <SortTh label="Current page" sortKey="page" table={controls} />
                  <SortTh label="Source" sortKey="source" table={controls} />
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Device</th>
                  <SortTh label="Pages" sortKey="pages" table={controls} />
                  <SortTh label="CTA clicks" sortKey="ctas" table={controls} />
                  <SortTh label="Last activity" sortKey="last" table={controls} />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((s) => (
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
        <TablePagination table={controls} />
      </AdminPanel>
    </div>
  );
}
