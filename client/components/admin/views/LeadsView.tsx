import { useEffect, useMemo, useState } from "react";
import { Download } from "lucide-react";
import { LEAD_STATUSES, STATUS_LABELS, loadLeads, type Lead, type LeadStatus } from "@/lib/admin-data";
import AdminPanel from "../AdminPanel";
import { SearchInput, SortTh, StatusPill, TablePagination, selectClass, useTable } from "../table";
import { LEAD_TONE } from "../status";
import LeadEditor from "./LeadEditor";
import { downloadCsv, leadsToCsv } from "./leadsCsv";

const REFRESH_MS = 30_000;

const LEAD_ACCESSORS: Record<string, (lead: Lead) => string | number> = {
  submitted: (l) => l.created_at,
  name: (l) => l.name.toLowerCase(),
  service: (l) => l.service_type.toLowerCase(),
  area: (l) => l.location.toLowerCase(),
  source: (l) => (l.source ?? "direct").toLowerCase(),
  status: (l) => STATUS_LABELS[l.status],
};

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

  const { rows, controls } = useTable(filtered, LEAD_ACCESSORS, { key: "submitted", dir: "desc" }, 10);
  const selected = leads?.find((l) => l.id === selectedId) ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">Leads & Enquiries</h1>
          <p className="mt-1 text-sm text-slate-500">Booking form submissions, with the visitor source for each one.</p>
        </div>
        <button
          type="button"
          onClick={() => downloadCsv(leadsToCsv(filtered), "leads.csv")}
          disabled={filtered.length === 0}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-slate-900 px-3.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-40"
        >
          <Download className="h-4 w-4" />
          Export CSV ({filtered.length})
        </button>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Could not load data: {error}</p>}

      <AdminPanel
        title={`${filtered.length} lead${filtered.length === 1 ? "" : "s"}`}
        description="Select a row to update its status, follow-up and notes"
        padded={false}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <SearchInput value={query} onChange={setQuery} placeholder="Search name, phone, area or service" />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as LeadStatus | "all")}
              className={selectClass}
              aria-label="Filter by status"
            >
              <option value="all">All statuses</option>
              {LEAD_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </div>
        }
      >
        {leads && filtered.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-slate-500">
            {leads.length === 0
              ? "No enquiries yet. They appear here as soon as someone books."
              : "No leads match these filters."}
          </p>
        )}
        {rows.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/60">
                <tr>
                  <SortTh label="Submitted" sortKey="submitted" table={controls} />
                  <SortTh label="Customer" sortKey="name" table={controls} />
                  <SortTh label="Service" sortKey="service" table={controls} />
                  <SortTh label="Area" sortKey="area" table={controls} />
                  <SortTh label="Source" sortKey="source" table={controls} />
                  <SortTh label="Status" sortKey="status" table={controls} />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedId(selectedId === lead.id ? null : lead.id)}
                    className={`cursor-pointer transition-colors hover:bg-slate-50 ${
                      selectedId === lead.id ? "bg-sky-50/60" : ""
                    }`}
                  >
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums text-slate-600">
                      {new Date(lead.created_at).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{lead.name}</div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="tabular-nums">{lead.phone}</span>
                        {(phoneCounts.get(lead.phone) ?? 0) > 1 && <StatusPill tone="amber">Duplicate phone</StatusPill>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{lead.service_type}</td>
                    <td className="px-4 py-3 text-slate-700">{lead.location}</td>
                    <td className="px-4 py-3 text-slate-600">{lead.source ?? "Direct"}</td>
                    <td className="px-4 py-3">
                      <StatusPill tone={LEAD_TONE[lead.status]}>{STATUS_LABELS[lead.status]}</StatusPill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <TablePagination table={controls} />
      </AdminPanel>

      {selected && (
        <AdminPanel title="Lead details" description={`${selected.name} · ${selected.phone}`}>
          <LeadEditor key={selected.id} lead={selected} onSaved={refresh} />
        </AdminPanel>
      )}
    </div>
  );
}
