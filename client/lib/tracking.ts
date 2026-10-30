import { SUPABASE_URL } from "./supabase";

const INGEST_URL = `${SUPABASE_URL}/functions/v1/ingest`;
const VISITOR_KEY = "ro_visitor_id";
const SESSION_KEY = "ro_session";
const SESSION_IDLE_MS = 30 * 60_000;
const HEARTBEAT_MS = 30_000;

type Ids = { visitorId: string; sessionId: string };
type StoredSession = { id: string; last: number };

function readVisitorId() {
  let id = localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

function currentIds(): Ids {
  const now = Date.now();
  let stored: StoredSession | null = null;
  try {
    stored = JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null");
  } catch {
    stored = null;
  }
  const active = stored && now - stored.last < SESSION_IDLE_MS;
  const sessionId = active ? stored.id : crypto.randomUUID();
  localStorage.setItem(SESSION_KEY, JSON.stringify({ id: sessionId, last: now }));
  return { visitorId: readVisitorId(), sessionId };
}

function send(body: Record<string, unknown>): Promise<boolean> {
  return fetch(INGEST_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    keepalive: true,
  })
    .then((res) => res.ok)
    .catch(() => false);
}

function attribution() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
    utm_term: params.get("utm_term"),
    utm_content: params.get("utm_content"),
    gclid: params.get("gclid"),
  };
}

function deviceInfo() {
  const ua = navigator.userAgent;
  const device_type = /tablet|ipad/i.test(ua) ? "tablet" : /mobi|android|iphone/i.test(ua) ? "mobile" : "desktop";
  const browser = /Edg\//.test(ua)
    ? "Edge"
    : /OPR\//.test(ua)
      ? "Opera"
      : /Chrome\//.test(ua)
        ? "Chrome"
        : /Firefox\//.test(ua)
          ? "Firefox"
          : /Safari\//.test(ua)
            ? "Safari"
            : "Other";
  const os = /Windows/.test(ua)
    ? "Windows"
    : /Android/.test(ua)
      ? "Android"
      : /iPhone|iPad/.test(ua)
        ? "iOS"
        : /Mac OS/.test(ua)
          ? "macOS"
          : /Linux/.test(ua)
            ? "Linux"
            : "Other";
  return { device_type, browser, os, screen: `${window.screen.width}x${window.screen.height}` };
}

let sessionStart: { id: string; promise: Promise<boolean> } | null = null;

function ensureSession(ids: Ids) {
  if (sessionStart?.id !== ids.sessionId) {
    const id = ids.sessionId;
    const promise = send({
      type: "session",
      ...ids,
      ...attribution(),
      ...deviceInfo(),
      path: window.location.pathname,
      referrer: document.referrer || null,
      user_agent: navigator.userAgent,
    }).then((ok) => {
      if (!ok && sessionStart?.id === id) sessionStart = null;
      return ok;
    });
    sessionStart = { id, promise };
  }
  return sessionStart.promise;
}

export async function trackPageView(path: string, title: string) {
  const ids = currentIds();
  if (!(await ensureSession(ids))) return;
  await send({ type: "page_view", ...ids, path, title, referrer: document.referrer || null });
}

export async function trackEvent(name: string, label: string | null, path: string, metadata?: Record<string, string | number>) {
  const ids = currentIds();
  if (!(await ensureSession(ids))) return;
  await send({ type: "event", ...ids, name, label, path, metadata });
}

export function startHeartbeat() {
  const timer = window.setInterval(() => {
    if (document.visibilityState !== "visible") return;
    send({ type: "heartbeat", ...currentIds(), path: window.location.pathname });
  }, HEARTBEAT_MS);
  return () => window.clearInterval(timer);
}

export function submitBooking(fields: { name: string; phone: string; location: string; issue: string }) {
  const ids = currentIds();
  return ensureSession(ids).then((ok) =>
    ok ? send({ type: "booking", ...ids, ...fields, landing_page: window.location.pathname }) : false,
  );
}
