import { ChevronsLeft, ChevronsRight, LogOut, Settings, X } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import { GROUPS, MODULES, type ModuleKey } from "./modules";
import { useAdminUser } from "./useAdminUser";

type Props = {
  active: ModuleKey;
  onSelect: (key: ModuleKey) => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

export default function AdminSidebar({
  active,
  onSelect,
  collapsed,
  onToggleCollapsed,
  mobileOpen,
  onCloseMobile,
}: Props) {
  const { name, email, initials } = useAdminUser();

  return (
    <>
      <div
        onClick={onCloseMobile}
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] transition-opacity duration-300 md:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col border-r border-white/5 bg-[#0b1020] text-slate-400 transition-[transform,width] duration-300 ease-out",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0",
          collapsed ? "md:w-[72px]" : "md:w-[250px]",
        )}
      >
        <div className={cn("flex h-16 shrink-0 items-center gap-3 px-5", collapsed && "md:justify-center md:px-0")}>
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sky-500 text-xs font-bold text-white">
            RO
          </div>
          <div className={cn("min-w-0 flex-1", collapsed && "md:hidden")}>
            <div className="truncate text-sm font-semibold text-white">BOOK RO SERVICE</div>
            <div className="truncate text-[11px] text-slate-500">Admin console</div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close menu"
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white md:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 pb-4">
          {GROUPS.map((group) => (
            <div key={group} className="mb-4">
              <div
                className={cn(
                  "px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600",
                  collapsed && "md:hidden",
                )}
              >
                {group}
              </div>
              <ul className="space-y-0.5">
                {MODULES.filter((m) => m.group === group).map((m) => {
                  const isActive = active === m.key;
                  const Icon = m.icon;
                  return (
                    <li key={m.key}>
                      <button
                        type="button"
                        onClick={() => onSelect(m.key)}
                        title={m.label}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-200",
                          isActive
                            ? "bg-white/10 font-medium text-white before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-r-full before:bg-sky-400"
                            : "hover:bg-white/5 hover:text-slate-100",
                          !isActive && !m.built && "text-slate-500",
                          collapsed && "md:justify-center md:px-0",
                        )}
                      >
                        <Icon className={cn("h-[18px] w-[18px] shrink-0", isActive && "text-sky-300")} />
                        <span className={cn("flex-1 truncate text-left", collapsed && "md:hidden")}>{m.label}</span>
                        {!m.built && (
                          <span
                            className={cn(
                              "rounded bg-white/5 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-500",
                              collapsed && "md:hidden",
                            )}
                          >
                            Soon
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/5 p-3">
          <div className={cn("flex items-center gap-3 rounded-lg px-2 py-2", collapsed && "md:justify-center md:px-0")}>
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-700 text-xs font-semibold text-white">
              {initials}
            </div>
            <div className={cn("min-w-0 flex-1", collapsed && "md:hidden")}>
              <div className="truncate text-sm font-medium text-white">{name}</div>
              <div className="truncate text-xs text-slate-500">{email}</div>
            </div>
          </div>
          <div className={cn("mt-1 flex gap-1", collapsed && "md:flex-col")}>
            <button
              type="button"
              onClick={() => onSelect("settings")}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm transition hover:bg-white/5 hover:text-white md:justify-start"
              title="Settings"
            >
              <Settings className="h-4 w-4 shrink-0" />
              <span className={cn(collapsed && "md:hidden")}>Settings</span>
            </button>
            <button
              type="button"
              onClick={() => supabase.auth.signOut()}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm transition hover:bg-red-500/10 hover:text-red-300 md:justify-start"
              title="Sign out"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span className={cn(collapsed && "md:hidden")}>Sign out</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleCollapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-20 hidden h-6 w-6 place-items-center rounded-full border border-slate-700 bg-[#0b1020] text-slate-400 shadow transition hover:text-white md:grid"
        >
          {collapsed ? <ChevronsRight className="h-3.5 w-3.5" /> : <ChevronsLeft className="h-3.5 w-3.5" />}
        </button>
      </aside>
    </>
  );
}
