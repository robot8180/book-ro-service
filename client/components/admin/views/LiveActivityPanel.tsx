import { useEffect, useState } from "react";
import { loadLiveVisitors, type ActivityItem, type LiveSession } from "@/lib/admin-data";
import AdminPanel from "../AdminPanel";
import type { ModuleKey } from "../modules";

const REFRESH_MS = 10_000;
const MAX_ROWS = 6;

type Data = { sessions: LiveSession[]; activity: Map<string, ActivityItem[]> };

function timeAgo(iso: string) {
  const seconds = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return `${seconds}s ago`;
  return `${Math.floor(seconds / 60)}m ago`;
}

export default function LiveActivityPanel({ onNavigate }: { onNavigate: (key: ModuleKey) => void }) {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = () =>
      loadLiveVisitors()
        .then(({ sessions, views, events }) => {
          if (cancelled) return;
          const activity = new Map<string, ActivityItem[]>();
          for (const item of [...views, ...events]) {
            const list = activity.get(item.session_id) ?? [];
            list.push(item);
            activity.set(item.session_id, list);
          }
          setData({ sessions, activity });
          setError(null);
        })
        .catch((e: Error) => !cancelled && setError(e.message));
    run();
    const timer = window.setInterval(run, REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  const sessions = data?.sessions.slice(0, MAX_ROWS) ?? [];

  return (
    <AdminPanel
      title="Live visitor activity"
      description="Visitors active in the last 2 minutes"
      padded={false}
      action={
        <button
          type="button"
          onClick={() => onNavigate("live")}
          className="text-xs font-semibold text-sky-700 transition hover:text-sky-900"
        >
          View all
        </button>
      }
    >
      {error && <p className="p-5 text-sm text-red-700">Could not load activity: {error}</p>}
      {!error && data && sessions.length === 0 && (
        <p className="p-5 text-sm text-slate-500">No visitors online right now.</p>
      )}
      {sessions.length > 0 && (
        <ul className="divide-y divide-slate-100">
          {sessions.map((s) => {
            const items = data?.activity.get(s.id) ?? [];
            const latest = [...items].sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
            return (
              <li key={s.id} className="flex items-start gap-3 px-5 py-3">
                <span className="relative mt-1.5 flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-xs text-slate-700">
                      {(s.visitor_id ?? s.id).slice(0, 8)}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums text-slate-500">{timeAgo(s.last_seen)}</span>
                  </div>
                  <div className="mt-0.5 truncate text-sm text-slate-900">{s.last_path ?? s.landing_page ?? "/"}</div>
                  <div className="truncate text-xs text-slate-500">
                    {latest?.name ? latest.name.replace(/_/g, " ") : `Viewed ${latest?.path ?? "/"}`}
                    {" · "}
                    {s.source ?? "Direct"}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </AdminPanel>
  );
}
