import type { ActivityItem, LiveSession } from "@/lib/admin-data";

const CTA_EVENTS = new Set(["call_click", "whatsapp_click", "link_click", "button_click"]);
const TIMELINE_LIMIT = 15;

type Props = {
  session: LiveSession;
  activity: ActivityItem[];
  open: boolean;
  onToggle: () => void;
};

function timeAgo(iso: string) {
  const seconds = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return `${seconds}s ago`;
  return `${Math.floor(seconds / 60)}m ago`;
}

function describe(item: ActivityItem) {
  if (item.name) return `${item.name.replace(/_/g, " ")}${item.label ? `: ${item.label}` : ""}`;
  return `Viewed ${item.path ?? "/"}`;
}

export default function LiveVisitorRow({ session, activity, open, onToggle }: Props) {
  const pages = activity.filter((a) => !a.name).length;
  const ctas = activity.filter((a) => a.name && CTA_EVENTS.has(a.name)).length;
  const device = [session.device_type, session.browser, session.os].filter(Boolean).join(" · ") || "Unknown";

  return (
    <>
      <tr className="cursor-pointer border-b transition hover:bg-slate-50" onClick={onToggle}>
        <td className="py-3 pr-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-slate-700">{(session.visitor_id ?? session.id).slice(0, 8)}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                session.is_returning ? "bg-indigo-50 text-indigo-700" : "bg-sky-50 text-sky-700"
              }`}
            >
              {session.is_returning ? "Returning" : "New"}
            </span>
          </div>
        </td>
        <td className="py-3 pr-3 text-slate-700">{session.last_path ?? session.landing_page ?? "/"}</td>
        <td className="py-3 pr-3 text-slate-700">{session.source ?? "Direct"}</td>
        <td className="py-3 pr-3 text-xs text-slate-600">{device}</td>
        <td className="py-3 pr-3 font-semibold text-slate-900">{pages}</td>
        <td className="py-3 pr-3 font-semibold text-slate-900">{ctas}</td>
        <td className="py-3 text-slate-600">{timeAgo(session.last_seen)}</td>
      </tr>
      {open && (
        <tr className="border-b bg-slate-50">
          <td colSpan={7} className="px-4 py-4">
            {activity.length === 0 ? (
              <p className="text-sm text-slate-500">No activity recorded yet.</p>
            ) : (
              <ol className="space-y-2 border-l-2 border-sky-200 pl-4">
                {activity.slice(0, TIMELINE_LIMIT).map((item, i) => (
                  <li key={`${item.created_at}-${i}`} className="text-sm text-slate-700">
                    <span className="mr-3 text-xs text-slate-500">
                      {new Date(item.created_at).toLocaleTimeString()}
                    </span>
                    {describe(item)}
                  </li>
                ))}
              </ol>
            )}
          </td>
        </tr>
      )}
    </>
  );
}
