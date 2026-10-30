import { useState } from "react";
import { LEAD_STATUSES, STATUS_LABELS, updateLead, type Lead, type LeadStatus } from "@/lib/admin-data";

type Props = {
  lead: Lead;
  onSaved: () => void;
};

const fieldClass =
  "mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20";

export default function LeadEditor({ lead, onSaved }: Props) {
  const [status, setStatus] = useState<LeadStatus>(lead.status);
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [assignedTo, setAssignedTo] = useState(lead.assigned_to ?? "");
  const [followUp, setFollowUp] = useState(lead.follow_up_at?.slice(0, 10) ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function save() {
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      await updateLead(lead.id, {
        status,
        notes: notes.trim() || null,
        assigned_to: assignedTo.trim() || null,
        follow_up_at: followUp ? new Date(followUp).toISOString() : null,
      });
      setSaved(true);
      onSaved();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Lead details</h3>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="text-slate-500">Phone</dt>
          <dd>
            <a href={`tel:${lead.phone}`} className="font-semibold text-sky-700 hover:underline">
              {lead.phone}
            </a>
          </dd>
          <dt className="text-slate-500">Area</dt>
          <dd className="text-slate-800">{lead.location}</dd>
          <dt className="text-slate-500">Service</dt>
          <dd className="text-slate-800">{lead.service_type}</dd>
          <dt className="text-slate-500">Source</dt>
          <dd className="text-slate-800">
            {lead.source ?? "Direct"}
            {lead.campaign ? ` · ${lead.campaign}` : ""}
          </dd>
          <dt className="text-slate-500">Landing page</dt>
          <dd className="text-slate-800">{lead.landing_page ?? "-"}</dd>
        </dl>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Follow-up</h3>
        <label className="block text-sm font-semibold text-slate-700">
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value as LeadStatus)} className={fieldClass}>
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Assigned to
          <input value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} className={fieldClass} />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Follow-up date
          <input type="date" value={followUp} onChange={(e) => setFollowUp(e.target.value)} className={fieldClass} />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Internal notes
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            className={fieldClass}
          />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex items-center gap-3">
          <button
            onClick={save}
            disabled={saving}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
          {saved && <span className="text-sm text-emerald-700">Saved</span>}
        </div>
      </div>
    </div>
  );
}
