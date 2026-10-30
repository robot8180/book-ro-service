import { ChevronDown } from "lucide-react";
import type { ActivityItem, LiveSession } from "@/lib/admin-data";
import { StatusPill } from "../table";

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
      <tr className="cursor-pointer transition-colors hover:bg-slate-50" onClick={onToggle}>
        <td className="px-4 py-3">
          <div className="flex items-center gap-2.5">
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
            <span className="font-mono text-xs text-slate-700">{(session.visitor_id ?? session.id).slice(0, 8)}</span>
            <StatusPill tone={session.is_returning ? "violet" : "sky"}>
              {session.is_returning ? "Returning" : "New"}
            </StatusPill>
          </div>
        </td>
        <td className="max-w-[220px] truncate px-4 py-3 text-slate-700">{session.last_path ?? session.landing_page ?? "/"}</td>
        <td className="px-4 py-3 text-slate-700">{session.source ?? "Direct"}</td>
        <td className="px-4 py-3 text-xs text-slate-600">{device}</td>
        <td className="px-4 py-3 tabular-nums font-medium text-slate-900">{pages}</td>
        <td className="px-4 py-3 tabular-nums font-medium text-slate-900">{ctas}</td>
        <td className="whitespace-nowrap px-4 py-3 tabular-nums text-slate-600">{timeAgo(session.last_seen)}</td>
      </tr>
      {open && (
        <tr className="bg-slate-50/70">
          <td colSpan={7} className="px-5 py-4">
            {activity.length === 0 ? (
              <p className="text-sm text-slate-500">No activity recorded yet.</p>
            ) : (
              <ol className="space-y-2 border-l-2 border-sky-200 pl-4">
                {activity.slice(0, TIMELINE_LIMIT).map((item, i) => (
                  <li key={`${item.created_at}-${i}`} className="text-sm text-slate-700">
                    <span className="mr-3 tabular-nums text-xs text-slate-500">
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
