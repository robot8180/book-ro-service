// BOOK RO SERVICE: receives visitor tracking and bookings from the website.
// Deploy with JWT verification OFF (the website calls it without a key):
//   supabase functions deploy ingest --no-verify-jwt
import { createClient } from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|preview|monitor|curl|wget|python|httpclient|java\//i;
const HEADLESS_UA = /headless|phantomjs|puppeteer|playwright|selenium|webdriver/i;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

/** Trim and cap a value so nobody can store huge strings. */
function str(v: unknown, max = 300): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t ? t.slice(0, max) : null;
}

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function trafficSource(b: Record<string, unknown>) {
  const utm = str(b.utm_source, 80);
  if (utm) return utm.toLowerCase();
  if (str(b.gclid)) return "google_ads";
  const ref = str(b.referrer, 500);
  if (!ref) return "direct";
  try {
    const host = new URL(ref).hostname.replace(/^www\./, "");
    if (/google\./.test(host)) return "google";
    if (/bing\./.test(host)) return "bing";
    if (/facebook\.|fb\./.test(host)) return "facebook";
    if (/instagram\./.test(host)) return "instagram";
    if (/youtube\./.test(host)) return "youtube";
    return host;
  } catch {
    return "referral";
  }
}

async function upsertSession(b: Record<string, unknown>, ipHash: string | null) {
  const id = b.sessionId as string;
  const visitorId = b.visitorId as string;

  const { data: existing, error: readError } = await db.from("sessions").select("id").eq("id", id).maybeSingle();
  if (readError) throw readError;
  if (existing) {
    await db.from("sessions").update({ last_seen: new Date().toISOString() }).eq("id", id);
    return;
  }

  const ua = str(b.user_agent, 500) ?? "";
  const screen = str(b.screen, 20);
  const reasons: string[] = [];
  let score = 0;
  if (BOT_UA.test(ua)) { score += 60; reasons.push("bot_user_agent"); }
  if (HEADLESS_UA.test(ua)) { score += 60; reasons.push("headless_browser"); }
  if (!screen || /^0x|x0$/.test(screen)) { score += 20; reasons.push("no_screen"); }
  if (ipHash) {
    const hourAgo = new Date(Date.now() - 60 * 60_000).toISOString();
    const { count } = await db
      .from("sessions")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("first_seen", hourAgo);
    if ((count ?? 0) >= 5) { score += 40; reasons.push("many_sessions_same_ip"); }
  }

  const { count: earlier } = await db
    .from("sessions")
    .select("id", { count: "exact", head: true })
    .eq("visitor_id", visitorId);

  const path = str(b.path, 300);
  const { error: insertError } = await db.from("sessions").insert({
    id,
    visitor_id: visitorId,
    landing_page: path,
    last_path: path,
    referrer: str(b.referrer, 500),
    source: trafficSource(b),
    medium: str(b.utm_medium, 80),
    campaign: str(b.utm_campaign, 150),
    term: str(b.utm_term, 150),
    content: str(b.utm_content, 150),
    gclid: str(b.gclid, 200),
    device_type: str(b.device_type, 20),
    browser: str(b.browser, 30),
    os: str(b.os, 30),
    screen,
    user_agent: ua || null,
    ip_hash: ipHash,
    is_returning: (earlier ?? 0) > 0,
    risk_score: score,
    risk_reasons: reasons,
    is_flagged: score >= 50,
  });
  // A parallel request may have created the same session first; that is fine.
  if (insertError && insertError.code !== "23505") throw insertError;
}

async function touch(sessionId: string, path: string | null, extra: Record<string, unknown> = {}) {
  await db
    .from("sessions")
    .update({ last_seen: new Date().toISOString(), ...(path ? { last_path: path } : {}), ...extra })
    .eq("id", sessionId);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "method not allowed" }, 405);

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return json({ error: "invalid json" }, 400);
  }

  const type = b.type;
  const sessionId = b.sessionId;
  if (typeof sessionId !== "string" || !UUID.test(sessionId) || typeof b.visitorId !== "string" || !UUID.test(b.visitorId)) {
    return json({ error: "invalid ids" }, 400);
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  const ipHash = ip ? await sha256(`book-ro-service:${ip}`) : null;
  const path = str(b.path, 300);

  try {
    switch (type) {
      case "session":
        await upsertSession(b, ipHash);
        return json({ ok: true });

      case "page_view": {
        await upsertSession(b, ipHash);
        const { error: pvError } = await db.from("page_views").insert({ session_id: sessionId, path, title: str(b.title, 200), referrer: str(b.referrer, 500) });
        if (pvError) throw pvError;
        const { data } = await db.from("sessions").select("page_view_count").eq("id", sessionId).single();
        await touch(sessionId, path, { page_view_count: (data?.page_view_count ?? 0) + 1 });
        return json({ ok: true });
      }

      case "event": {
        const name = str(b.name, 60);
        if (!name) return json({ error: "missing name" }, 400);
        await upsertSession(b, ipHash);
        const metadata = b.metadata && typeof b.metadata === "object" ? b.metadata : null;
        const { error: evError } = await db.from("events").insert({ session_id: sessionId, name, label: str(b.label, 120), path, metadata });
        if (evError) throw evError;
        await touch(sessionId, path);
        return json({ ok: true });
      }

      case "heartbeat":
        await touch(sessionId, path);
        return json({ ok: true });

      case "booking": {
        const name = str(b.name, 100);
        const phone = str(b.phone, 20);
        if (!name || !phone || !/^[+0-9\s()-]{7,20}$/.test(phone)) return json({ error: "name and a valid phone are required" }, 400);
        await upsertSession(b, ipHash);
        const { error } = await db.from("bookings").insert({
          name,
          phone,
          location: str(b.location, 200) ?? "",
          service_type: str(b.issue, 100) ?? "",
          session_id: sessionId,
          visitor_id: b.visitorId,
          landing_page: str(b.landing_page, 300),
        });
        if (error) throw error;
        await touch(sessionId, null);
        return json({ ok: true });
      }

      default:
        return json({ error: "unknown type" }, 400);
    }
  } catch (e) {
    console.error("ingest failed", type, e);
    return json({ error: "server error" }, 500);
  }
});
