import { useEffect, useState } from "react";
import { loadLeads, STATUS_LABELS, type Lead } from "@/lib/admin-data";
import AdminPanel from "../AdminPanel";
import { StatusPill } from "../table";
import { LEAD_TONE } from "../status";
import type { ModuleKey } from "../modules";

const REFRESH_MS = 30_000;

export default function RecentLeadsPanel({ onNavigate }: { onNavigate: (key: ModuleKey) => void }) {
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = () =>
      loadLeads()
        .then((rows) => {
          if (!cancelled) {
            setLeads(rows.slice(0, 6));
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

  return (
    <AdminPanel
      title="Recent leads"
      description="Latest booking form submissions"
      padded={false}
      action={
        <button
          type="button"
          onClick={() => onNavigate("leads")}
          className="text-xs font-semibold text-sky-700 transition hover:text-sky-900"
        >
          View all
        </button>
      }
    >
      {error && <p className="p-5 text-sm text-red-700">Could not load leads: {error}</p>}
      {!error && leads && leads.length === 0 && (
        <p className="p-5 text-sm text-slate-500">No enquiries yet. They appear here as soon as someone books.</p>
      )}
      {leads && leads.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50/60 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-2.5">Customer</th>
                <th className="px-4 py-2.5">Service</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-5 py-2.5 text-right">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.map((lead) => (
                <tr
                  key={lead.id}
                  onClick={() => onNavigate("leads")}
                  className="cursor-pointer transition-colors hover:bg-slate-50"
                >
                  <td className="px-5 py-3">
                    <div className="font-medium text-slate-900">{lead.name}</div>
                    <div className="text-xs text-slate-500">{lead.location}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{lead.service_type}</td>
                  <td className="px-4 py-3">
                    <StatusPill tone={LEAD_TONE[lead.status]}>{STATUS_LABELS[lead.status]}</StatusPill>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-right tabular-nums text-slate-600">
                    {new Date(lead.created_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminPanel>
  );
}
