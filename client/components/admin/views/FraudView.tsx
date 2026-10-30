import { useEffect, useMemo, useState } from "react";
import { loadFraud, type FraudSummary, type Range } from "@/lib/admin-data";
import StatCard from "../StatCard";
import AdminPanel from "../AdminPanel";
import BarList from "../BarList";

const REFRESH_MS = 30_000;

const RANGES: { key: Range; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "7d", label: "Last 7 days" },
  { key: "30d", label: "Last 30 days" },
];

function formatTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function FraudView() {
  const [range, setRange] = useState<Range>("7d");
  const [data, setData] = useState<FraudSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = () =>
      loadFraud(range)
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

  const reasons = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of data?.sessions ?? []) {
      for (const r of s.risk_reasons) counts[r] = (counts[r] ?? 0) + 1;
    }
    return Object.entries(counts)
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value);
  }, [data]);

  const flaggedRate =
    data && data.total > 0 ? `${((data.flagged / data.total) * 100).toFixed(1)}%` : "-";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Fraud Detection</h1>
          <p className="text-sm text-slate-500">
            Each new visit is scored on bot signals. Visits scoring 50 or more are flagged.
          </p>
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

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
        <StatCard tone="sky" label="Visits scored" value={data?.total} />
        <StatCard tone="amber" label="Flagged visits" value={data?.flagged} />
        <StatCard tone="emerald" label="Flagged rate" value={flaggedRate} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <AdminPanel title="Why visits were flagged">
          <BarList items={reasons} emptyText="No flagged visits in this range." />
        </AdminPanel>

        <div className="lg:col-span-2">
          <AdminPanel title="Flagged visits">
            {data && data.sessions.length === 0 ? (
              <p className="text-sm text-slate-500">No flagged visits in this range.</p>
            ) : (
              <div className="-mx-5 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="text-[11px] uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-2 font-semibold">Time</th>
                      <th className="px-3 py-2 font-semibold">Score</th>
                      <th className="px-3 py-2 font-semibold">Reasons</th>
                      <th className="px-3 py-2 font-semibold">Device</th>
                      <th className="px-3 py-2 font-semibold">Source</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data?.sessions.map((s) => (
                      <tr key={s.id} className="align-top">
                        <td className="whitespace-nowrap px-5 py-3 text-slate-600">{formatTime(s.first_seen)}</td>
                        <td className="px-3 py-3">
                          <span className="rounded-md bg-red-50 px-2 py-0.5 font-bold text-red-700">
                            {s.risk_score}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex flex-wrap gap-1">
                            {s.risk_reasons.map((r) => (
                              <span key={r} className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">
                                {r}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-3 py-3 text-slate-600">
                          {[s.device_type, s.browser, s.os].filter(Boolean).join(" · ") || "-"}
                        </td>
                        <td className="px-3 py-3 text-slate-600">{s.source ?? "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </AdminPanel>
        </div>
      </div>
    </div>
  );
}
