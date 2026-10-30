import { supabase } from "./supabase";

const SESSION_KEY = "ro_session_id";
const SESSION_CREATED_KEY = "ro_session_created";
const HEARTBEAT_MS = 30_000;

export function getSessionId(): string {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export async function startSession() {
  const id = getSessionId();
  if (localStorage.getItem(SESSION_CREATED_KEY) === id) return id;
  const { error } = await supabase.from("sessions").insert({
    id,
    landing_page: window.location.pathname,
    referrer: document.referrer || null,
    user_agent: navigator.userAgent,
  });
  if (!error) localStorage.setItem(SESSION_CREATED_KEY, id);
  return id;
}

export function touchSession() {
  return supabase
    .from("sessions")
    .update({ last_seen: new Date().toISOString() })
    .eq("id", getSessionId());
}

export async function trackPageView(path: string) {
  const id = await startSession();
  await Promise.all([
    supabase.from("page_views").insert({ session_id: id, path }),
    touchSession(),
  ]);
}

export async function trackEvent(name: string, label: string | null, path: string) {
  const id = await startSession();
  await supabase.from("events").insert({ session_id: id, name, label, path });
}

export function startHeartbeat() {
  const timer = window.setInterval(() => {
    touchSession();
  }, HEARTBEAT_MS);
  return () => window.clearInterval(timer);
}
