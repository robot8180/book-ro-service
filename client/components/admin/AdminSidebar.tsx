import { useLayoutEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

export const MODULES = [
  { key: "overview", label: "Overview", group: "Monitor", built: true },
  { key: "live", label: "Live Visitors", group: "Monitor", built: true },
  { key: "intelligence", label: "Visitor Intelligence", group: "Monitor", built: false },
  { key: "leads", label: "Leads & Enquiries", group: "Pipeline", built: true },
  { key: "cta", label: "CTA Tracking", group: "Analytics", built: false },
  { key: "forms", label: "Form Analytics", group: "Analytics", built: false },
  { key: "traffic", label: "Traffic Analytics", group: "Analytics", built: false },
  { key: "ads", label: "Google Ads Analytics", group: "Analytics", built: false },
  { key: "pages", label: "Page Analytics", group: "Analytics", built: false },
  { key: "geo", label: "Geographic Analytics", group: "Analytics", built: false },
  { key: "devices", label: "Device Analytics", group: "Analytics", built: false },
  { key: "journey", label: "Visitor Journey", group: "Analytics", built: false },
  { key: "fraud", label: "Fraud Detection", group: "System", built: false },
  { key: "events", label: "Event Logs", group: "System", built: false },
  { key: "notifications", label: "Notifications", group: "System", built: false },
  { key: "settings", label: "Settings", group: "System", built: false },
] as const;

export type ModuleKey = (typeof MODULES)[number]["key"];

const GROUPS = ["Monitor", "Pipeline", "Analytics", "System"] as const;

type Props = {
  active: ModuleKey;
  onSelect: (key: ModuleKey) => void;
};

export default function AdminSidebar({ active, onSelect }: Props) {
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Partial<Record<ModuleKey, HTMLButtonElement | null>>>({});
  const [indicator, setIndicator] = useState<{ top: number; height: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = itemRefs.current[active];
      if (el) setIndicator({ top: el.offsetTop + 8, height: el.offsetHeight - 16 });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  return (
    <aside className="sticky top-0 z-20 flex flex-col bg-[#0b1220] text-slate-400 shadow-lg shadow-slate-900/10 md:h-screen md:w-64 md:shrink-0 md:shadow-none">
      <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-5 md:py-5">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 text-xs font-extrabold text-white shadow-lg shadow-sky-500/20">
            RO
          </div>
          <div>
            <div className="text-sm font-bold text-white">RO Service</div>
            <div className="text-[11px] uppercase tracking-wider text-slate-500">Admin console</div>
          </div>
        </div>
        <button
          onClick={() => supabase.auth.signOut()}
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 md:hidden"
        >
          Sign out
        </button>
      </div>

      <nav
        ref={navRef}
        className="relative flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:overflow-y-auto md:pb-0"
      >
        {indicator && (
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 hidden w-[3px] rounded-r-full bg-gradient-to-b from-sky-300 to-indigo-400 shadow-[0_0_10px_rgba(56,189,248,0.7)] transition-[top,height] duration-300 ease-out md:block"
            style={{ top: indicator.top, height: indicator.height }}
          />
        )}
        {GROUPS.map((group) => (
          <div key={group} className="flex gap-1 md:contents">
            <div className="hidden px-3 pb-1 pt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600 md:block">
              {group}
            </div>
            {MODULES.filter((m) => m.group === group).map((m) => {
              const isActive = active === m.key;
              return (
                <button
                  key={m.key}
                  ref={(el) => {
                    itemRefs.current[m.key] = el;
                  }}
                  onClick={() => onSelect(m.key)}
                  className={`flex shrink-0 items-center justify-between gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm transition-colors duration-200 ${
                    isActive
                      ? "bg-white/10 font-semibold text-white"
                      : m.built
                        ? "hover:bg-white/5 hover:text-slate-100"
                        : "text-slate-500 hover:bg-white/5 hover:text-slate-300"
                  }`}
                >
                  <span>{m.label}</span>
                  {!m.built && (
                    <span className="hidden rounded bg-slate-800 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-500 md:inline">
                      Soon
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="hidden border-t border-white/5 px-4 py-4 md:block">
        <button
          onClick={() => supabase.auth.signOut()}
          className="w-full rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
