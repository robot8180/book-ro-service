import { supabase } from "@/lib/supabase";

export const MODULES = [
  { key: "overview", label: "Overview", built: true },
  { key: "live", label: "Live Visitors", built: true },
  { key: "intelligence", label: "Visitor Intelligence", built: false },
  { key: "leads", label: "Leads & Enquiries", built: true },
  { key: "cta", label: "CTA Tracking", built: false },
  { key: "forms", label: "Form Analytics", built: false },
  { key: "traffic", label: "Traffic Analytics", built: false },
  { key: "ads", label: "Google Ads Analytics", built: false },
  { key: "pages", label: "Page Analytics", built: false },
  { key: "geo", label: "Geographic Analytics", built: false },
  { key: "devices", label: "Device Analytics", built: false },
  { key: "journey", label: "Visitor Journey", built: false },
  { key: "fraud", label: "Fraud Detection", built: false },
  { key: "events", label: "Event Logs", built: false },
  { key: "notifications", label: "Notifications", built: false },
  { key: "settings", label: "Settings", built: false },
] as const;

export type ModuleKey = (typeof MODULES)[number]["key"];

type Props = {
  active: ModuleKey;
  onSelect: (key: ModuleKey) => void;
};

export default function AdminSidebar({ active, onSelect }: Props) {
  return (
    <aside className="flex flex-col bg-[#0f1729] text-slate-300 md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0">
      <div className="flex items-center justify-between gap-3 px-5 py-5">
        <div>
          <div className="text-sm font-bold uppercase tracking-widest text-white">RO Service</div>
          <div className="text-xs text-slate-400">Admin</div>
        </div>
        <button
          onClick={() => supabase.auth.signOut()}
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 md:hidden"
        >
          Sign out
        </button>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:overflow-visible md:pb-0">
        {MODULES.map((m) => (
          <button
            key={m.key}
            onClick={() => onSelect(m.key)}
            className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
              active === m.key ? "bg-white/10 font-semibold text-white" : "hover:bg-white/5 hover:text-white"
            }`}
          >
            <span>{m.label}</span>
            {!m.built && <span className="hidden text-[10px] uppercase text-slate-500 md:inline">Soon</span>}
          </button>
        ))}
      </nav>
      <div className="hidden px-5 py-4 md:block">
        <button
          onClick={() => supabase.auth.signOut()}
          className="w-full rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
