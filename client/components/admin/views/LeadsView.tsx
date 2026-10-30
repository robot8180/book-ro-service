import { useEffect, useMemo, useState } from "react";
import { LEAD_STATUSES, STATUS_LABELS, loadLeads, type Lead, type LeadStatus } from "@/lib/admin-data";
import AdminPanel from "../AdminPanel";
import LeadEditor from "./LeadEditor";
import { downloadCsv, leadsToCsv } from "./leadsCsv";

const REFRESH_MS = 30_000;

export default function LeadsView() {
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<LeadStatus | "all">("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const refresh = () =>
    loadLeads()
      .then((rows) => {
        setLeads(rows);
        setError(null);
      })
      .catch((e: Error) => setError(e.message));

  useEffect(() => {
    refresh();
    const timer = window.setInterval(refresh, REFRESH_MS);
    return () => window.clearInterval(timer);
  }, []);

  const phoneCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const lead of leads ?? []) counts.set(lead.phone, (counts.get(lead.phone) ?? 0) + 1);
    return counts;
  }, [leads]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (leads ?? []).filter((lead) => {
      if (status !== "all" && lead.status !== status) return false;
      if (!q) return true;
      return [lead.name, lead.phone, lead.location, lead.service_type].some((v) => v.toLowerCase().includes(q));
    });
  }, [leads, query, status]);

  const selected = leads?.find((l) => l.id === selectedId) ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Leads & Enquiries</h1>
          <p className="text-sm text-slate-500">Booking form submissions, with the visitor source for each one.</p>
        </div>
        <button
          onClick={() => downloadCsv(leadsToCsv(filtered), "leads.csv")}
          disabled={filtered.length === 0}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
        >
          Export CSV ({filtered.length})
        </button>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Could not load data: {error}</p>}

      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, phone, area or service"
          className="h-10 min-w-[240px] flex-1 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as LeadStatus | "all")}
          className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-sky-500"
        >
          <option value="all">All statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>

      <AdminPanel title={`${filtered.length} lead${filtered.length === 1 ? "" : "s"}`}>
        {leads && filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-500">
            {leads.length === 0 ? "No enquiries yet. They appear here as soon as someone books." : "No leads match these filters."}
          </p>
        )}
        {filtered.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="py-2 font-semibold">Submitted</th>
                  <th className="py-2 font-semibold">Customer</th>
                  <th className="py-2 font-semibold">Service</th>
                  <th className="py-2 font-semibold">Area</th>
                  <th className="py-2 font-semibold">Source</th>
                  <th className="py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedId(selectedId === lead.id ? null : lead.id)}
                    className="cursor-pointer border-b transition hover:bg-slate-50"
                  >
                    <td className="py-3 pr-3 text-slate-600">{new Date(lead.created_at).toLocaleString()}</td>
                    <td className="py-3 pr-3">
                      <div className="font-semibold text-slate-900">{lead.name}</div>
                      <div className="text-xs text-slate-500">
                        {lead.phone}
                        {(phoneCounts.get(lead.phone) ?? 0) > 1 && (
                          <span className="ml-2 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                            Duplicate phone
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-slate-700">{lead.service_type}</td>
                    <td className="py-3 pr-3 text-slate-700">{lead.location}</td>
                    <td className="py-3 pr-3 text-slate-600">{lead.source ?? "Direct"}</td>
                    <td className="py-3 text-slate-700">{STATUS_LABELS[lead.status]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {selected && (
          <div className="mt-6 border-t pt-6">
            <LeadEditor key={selected.id} lead={selected} onSaved={refresh} />
          </div>
        )}
      </AdminPanel>
    </div>
  );
}
