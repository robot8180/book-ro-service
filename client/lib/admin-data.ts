import { supabase } from "./supabase";

export type Range = "today" | "7d" | "30d";

export const RANGE_OPTIONS: { key: Range; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "7d", label: "7 days" },
  { key: "30d", label: "30 days" },
];

export const LIVE_WINDOW_MS = 2 * 60_000;

export const LEAD_STATUSES = [
  "new",
  "contacted",
  "interested",
  "follow_up",
  "converted",
  "not_interested",
  "invalid",
  "spam",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  interested: "Interested",
  follow_up: "Follow-up",
  converted: "Converted",
  not_interested: "Not interested",
  invalid: "Invalid",
  spam: "Spam",
};

export type Overview = {
  sessions: number;
  unique_visitors: number;
  page_views: number;
  live_now: number;
  leads: number;
  calls: number;
  whatsapp: number;
  bounce_rate: number;
  avg_duration_seconds: number;
  traffic: Record<string, number>;
  devices: Record<string, number>;
  top_pages: { path: string; views: number }[];
  top_ctas: { name: string; label: string | null; clicks: number }[];
  daily: { day: string; views: number }[];
};

export function rangeStart(range: Range) {
  const d = new Date();
  if (range === "today") {
    d.setHours(0, 0, 0, 0);
  } else {
    d.setDate(d.getDate() - (range === "7d" ? 7 : 30));
  }
  return d.toISOString();
}

export async function loadOverview(range: Range): Promise<Overview> {
  const { data, error } = await supabase.rpc("admin_overview", { since: rangeStart(range) });
  if (error) throw error;
  return data as Overview;
}

export type LiveSession = {
  id: string;
  visitor_id: string | null;
  landing_page: string | null;
  last_path: string | null;
  first_seen: string;
  last_seen: string;
  source: string | null;
  campaign: string | null;
  device_type: string | null;
  browser: string | null;
  os: string | null;
  screen: string | null;
  is_returning: boolean;
};

export type ActivityItem = {
  session_id: string;
  path: string | null;
  title?: string | null;
  name?: string;
  label?: string | null;
  created_at: string;
};

export async function loadLiveVisitors() {
  const since = new Date(Date.now() - LIVE_WINDOW_MS).toISOString();
  const { data: sessions, error } = await supabase
    .from("sessions")
    .select(
      "id, visitor_id, landing_page, last_path, first_seen, last_seen, source, campaign, device_type, browser, os, screen, is_returning",
    )
    .gte("last_seen", since)
    .order("last_seen", { ascending: false })
    .limit(100);
  if (error) throw error;

  const list = (sessions ?? []) as LiveSession[];
  if (list.length === 0) return { sessions: list, views: [] as ActivityItem[], events: [] as ActivityItem[] };

  const ids = list.map((s) => s.id);
  const [views, events] = await Promise.all([
    supabase
      .from("page_views")
      .select("session_id, path, title, created_at")
      .in("session_id", ids)
      .order("created_at", { ascending: false })
      .limit(1000),
    supabase
      .from("events")
      .select("session_id, name, label, path, created_at")
      .in("session_id", ids)
      .order("created_at", { ascending: false })
      .limit(1000),
  ]);
  if (views.error) throw views.error;
  if (events.error) throw events.error;

  return {
    sessions: list,
    views: (views.data ?? []) as ActivityItem[],
    events: (events.data ?? []) as ActivityItem[],
  };
}

export type Lead = {
  id: number;
  created_at: string;
  name: string;
  phone: string;
  location: string;
  service_type: string;
  status: LeadStatus;
  notes: string | null;
  assigned_to: string | null;
  follow_up_at: string | null;
  session_id: string | null;
  visitor_id: string | null;
  source: string | null;
  campaign: string | null;
  landing_page: string | null;
};

export async function loadLeads(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw error;
  const leads = (data ?? []) as Lead[];

  const sessionIds = [...new Set(leads.map((l) => l.session_id).filter((id): id is string => !!id))];
  if (sessionIds.length === 0) return leads;

  const { data: sessions, error: sessionError } = await supabase
    .from("sessions")
    .select("id, source, campaign, landing_page")
    .in("id", sessionIds);
  if (sessionError) throw sessionError;

  const bySession = new Map((sessions ?? []).map((s) => [s.id as string, s]));
  return leads.map((lead) => {
    const s = lead.session_id ? bySession.get(lead.session_id) : undefined;
    return {
      ...lead,
      source: s?.source ?? null,
      campaign: s?.campaign ?? null,
      landing_page: s?.landing_page ?? null,
    };
  });
}

export type FlaggedSession = {
  id: string;
  first_seen: string;
  last_seen: string;
  source: string | null;
  device_type: string | null;
  browser: string | null;
  os: string | null;
  user_agent: string | null;
  last_path: string | null;
  risk_score: number;
  risk_reasons: string[];
};

export type FraudSummary = {
  total: number;
  flagged: number;
  sessions: FlaggedSession[];
};

export async function loadFraud(range: Range): Promise<FraudSummary> {
  const since = rangeStart(range);
  const [total, flagged] = await Promise.all([
    supabase.from("sessions").select("id", { count: "exact", head: true }).gte("first_seen", since),
    supabase
      .from("sessions")
      .select(
        "id, first_seen, last_seen, source, device_type, browser, os, user_agent, last_path, risk_score, risk_reasons",
        { count: "exact" },
      )
      .eq("is_flagged", true)
      .gte("first_seen", since)
      .order("first_seen", { ascending: false })
      .limit(200),
  ]);
  if (total.error) throw total.error;
  if (flagged.error) throw flagged.error;
  return {
    total: total.count ?? 0,
    flagged: flagged.count ?? 0,
    sessions: (flagged.data ?? []) as FlaggedSession[],
  };
}

export async function updateLead(
  id: number,
  patch: Partial<Pick<Lead, "status" | "notes" | "assigned_to" | "follow_up_at">>,
) {
  const { error } = await supabase
    .from("bookings")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}
