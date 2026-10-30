import { useMemo, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, ChevronsUpDown, ChevronUp, ChevronDown, Search } from "lucide-react";

type Dir = "asc" | "desc";
export type SortState = { key: string; dir: Dir };

export type TableControls = {
  sort: SortState;
  toggleSort: (key: string) => void;
  page: number;
  pageCount: number;
  total: number;
  pageSize: number;
  setPage: (page: number) => void;
};

export function useTable<T>(
  rows: T[],
  accessors: Record<string, (row: T) => string | number>,
  initial: SortState,
  pageSize = 10,
) {
  const [sort, setSort] = useState<SortState>(initial);
  const [page, setPage] = useState(0);

  const sorted = useMemo(() => {
    const get = accessors[sort.key];
    if (!get) return rows;
    return [...rows].sort((a, b) => {
      const x = get(a);
      const y = get(b);
      const result = x < y ? -1 : x > y ? 1 : 0;
      return sort.dir === "asc" ? result : -result;
    });
  }, [rows, sort, accessors]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, pageCount - 1);
  const pageRows = sorted.slice(current * pageSize, (current + 1) * pageSize);

  const controls: TableControls = {
    sort,
    toggleSort: (key) => {
      setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));
      setPage(0);
    },
    page: current,
    pageCount,
    total: sorted.length,
    pageSize,
    setPage,
  };

  return { rows: pageRows, controls };
}

export function SortTh({
  label,
  sortKey,
  table,
  align = "left",
}: {
  label: string;
  sortKey: string;
  table: TableControls;
  align?: "left" | "right";
}) {
  const active = table.sort.key === sortKey;
  const Icon = !active ? ChevronsUpDown : table.sort.dir === "asc" ? ChevronUp : ChevronDown;
  return (
    <th
      scope="col"
      aria-sort={active ? (table.sort.dir === "asc" ? "ascending" : "descending") : "none"}
      className={`whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${
        align === "right" ? "text-right" : "text-left"
      }`}
    >
      <button
        type="button"
        onClick={() => table.toggleSort(sortKey)}
        className={`inline-flex items-center gap-1 transition hover:text-slate-900 ${active ? "text-slate-900" : ""}`}
      >
        {label}
        <Icon className={`h-3.5 w-3.5 ${active ? "opacity-100" : "opacity-40"}`} />
      </button>
    </th>
  );
}

export function TablePagination({ table }: { table: TableControls }) {
  if (table.total === 0) return null;
  const from = table.page * table.pageSize + 1;
  const to = Math.min(table.total, (table.page + 1) * table.pageSize);
  return (
    <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
      <span className="tabular-nums">
        Showing {from}–{to} of {table.total}
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => table.setPage(table.page - 1)}
          disabled={table.page === 0}
          aria-label="Previous page"
          className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="px-2 tabular-nums text-slate-700">
          {table.page + 1} / {table.pageCount}
        </span>
        <button
          type="button"
          onClick={() => table.setPage(table.page + 1)}
          disabled={table.page >= table.pageCount - 1}
          aria-label="Next page"
          className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div className="relative min-w-[220px] flex-1 sm:max-w-sm">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
      />
    </div>
  );
}

export const selectClass =
  "h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20";

const PILL_TONES = {
  sky: "bg-sky-50 text-sky-700 ring-sky-600/15",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/20",
  red: "bg-red-50 text-red-700 ring-red-600/15",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/15",
  slate: "bg-slate-100 text-slate-600 ring-slate-500/15",
} as const;

export type PillTone = keyof typeof PILL_TONES;

export function StatusPill({ tone, children }: { tone: PillTone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${PILL_TONES[tone]}`}
    >
      {children}
    </span>
  );
}
