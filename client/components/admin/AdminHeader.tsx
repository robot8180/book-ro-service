import { useEffect, useMemo, useRef, useState } from "react";
import { Bell, CalendarDays, ChevronRight, LogOut, Menu, Search, Settings } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { RANGE_OPTIONS, type Range } from "@/lib/admin-data";
import { cn } from "@/lib/utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MODULES, type AdminModule, type ModuleKey } from "./modules";
import { useAdminUser } from "./useAdminUser";

const REFRESH_MS = 30_000;

type Props = {
  module: AdminModule;
  range: Range;
  onRangeChange: (range: Range) => void;
  onSelect: (key: ModuleKey) => void;
  onOpenMenu: () => void;
};

export default function AdminHeader({ module, range, onRangeChange, onSelect, onOpenMenu }: Props) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open menu"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-600 transition hover:bg-slate-100 md:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-1.5 text-sm sm:flex">
        <span className="text-slate-500">Admin</span>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" />
        <span className="text-slate-500">{module.group}</span>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" />
        <span className="truncate font-medium text-slate-900">{module.label}</span>
      </nav>
      <span className="truncate text-sm font-semibold text-slate-900 sm:hidden">{module.label}</span>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <ModuleSearch onSelect={onSelect} />

        {module.usesRange && (
          <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 md:flex">
            <CalendarDays className="h-4 w-4 text-slate-400" />
            <select
              value={range}
              onChange={(e) => onRangeChange(e.target.value as Range)}
              aria-label="Date range"
              className="h-8 bg-transparent text-sm font-medium text-slate-700 outline-none"
            >
              {RANGE_OPTIONS.map((r) => (
                <option key={r.key} value={r.key}>
                  {r.label === "Today" ? "Today" : `Last ${r.label}`}
                </option>
              ))}
            </select>
          </div>
        )}

        <NewLeadsBell onOpen={() => onSelect("leads")} />
        <ProfileMenu onSelect={onSelect} />
      </div>
    </header>
  );
}

function ModuleSearch({ onSelect }: { onSelect: (key: ModuleKey) => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return MODULES.filter((m) => m.label.toLowerCase().includes(q)).slice(0, 8);
  }, [query]);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  function pick(key: ModuleKey) {
    onSelect(key);
    setQuery("");
    setOpen(false);
  }

  return (
    <div ref={wrapRef} className="relative hidden w-56 lg:block xl:w-72">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && matches[0]) pick(matches[0].key);
          if (e.key === "Escape") setOpen(false);
        }}
        placeholder="Search modules"
        className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20"
      />
      {open && query.trim() && (
        <ul className="absolute left-0 right-0 top-11 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
          {matches.length === 0 && <li className="px-3 py-2 text-sm text-slate-500">No matching modules</li>}
          {matches.map((m) => (
            <li key={m.key}>
              <button
                type="button"
                onClick={() => pick(m.key)}
                className={cn("flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-slate-50")}
              >
                <span className="text-slate-800">{m.label}</span>
                <span className="text-xs text-slate-400">{m.group}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function NewLeadsBell({ onOpen }: { onOpen: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const run = () =>
      supabase
        .from("bookings")
        .select("id", { count: "exact", head: true })
        .eq("status", "new")
        .then(({ count: total }) => {
          if (!cancelled) setCount(total ?? 0);
        });
    run();
    const timer = window.setInterval(run, REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={count > 0 ? `${count} new leads` : "No new leads"}
      title={count > 0 ? `${count} new leads` : "No new leads"}
      className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
    >
      <Bell className="h-[18px] w-[18px]" />
      {count > 0 && (
        <span className="absolute right-1.5 top-1.5 grid h-2 w-2 place-items-center">
          <span className="absolute h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
          <span className="relative h-2 w-2 rounded-full bg-sky-500" />
        </span>
      )}
    </button>
  );
}

function ProfileMenu({ onSelect }: { onSelect: (key: ModuleKey) => void }) {
  const { name, email, initials } = useAdminUser();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account menu"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-900 text-xs font-semibold text-white ring-2 ring-white transition hover:ring-slate-200"
        >
          {initials}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <div className="text-sm font-semibold text-slate-900">{name}</div>
          <div className="truncate text-xs text-slate-500">{email}</div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => onSelect("settings")}>
          <Settings className="mr-2 h-4 w-4" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => supabase.auth.signOut()} className="text-red-600 focus:text-red-700">
          <LogOut className="mr-2 h-4 w-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
