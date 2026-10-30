import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import StatCard from "./StatCard";
import LiveVisitorsTable, { type LiveSession } from "./LiveVisitorsTable";
import BookingsTable, { type Booking } from "./BookingsTable";
import RecentClicksTable, { type ClickEvent } from "./RecentClicksTable";

const REFRESH_MS = 15_000;
const LIVE_WINDOW_MS = 2 * 60_000;

type Stats = {
  live: number;
  uniqueVisitors: number;
  totalPageViews: number;
  todayPageViews: number;
  totalBookings: number;
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [liveSessions, setLiveSessions] = useState<LiveSession[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [clicks, setClicks] = useState<ClickEvent[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const sinceLive = new Date(Date.now() - LIVE_WINDOW_MS).toISOString();
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const [live, uniques, views, todayViews, bookingCount, liveList, bookingList, clickList] =
      await Promise.all([
        supabase.from("sessions").select("id", { count: "exact", head: true }).gte("last_seen", sinceLive),
        supabase.from("sessions").select("id", { count: "exact", head: true }),
        supabase.from("page_views").select("id", { count: "exact", head: true }),
        supabase
          .from("page_views")
          .select("id", { count: "exact", head: true })
          .gte("created_at", startOfDay.toISOString()),
        supabase.from("bookings").select("id", { count: "exact", head: true }),
        supabase
          .from("sessions")
          .select("id, landing_page, last_seen, user_agent")
          .gte("last_seen", sinceLive)
          .order("last_seen", { ascending: false })
          .limit(50),
        supabase.from("bookings").select("*").order("created_at", { ascending: false }).limit(50),
        supabase
          .from("events")
          .select("name, label, path, created_at")
          .order("created_at", { ascending: false })
          .limit(50),
      ]);

    const failed = [live, uniques, views, todayViews, bookingCount, liveList, bookingList, clickList].find(
      (r) => r.error,
    );
    if (failed?.error) {
      setError(failed.error.message);
      return;
    }

    setError(null);
    setStats({
      live: live.count ?? 0,
      uniqueVisitors: uniques.count ?? 0,
      totalPageViews: views.count ?? 0,
      todayPageViews: todayViews.count ?? 0,
      totalBookings: bookingCount.count ?? 0,
    });
    setLiveSessions((liveList.data ?? []) as LiveSession[]);
    setBookings((bookingList.data ?? []) as Booking[]);
    setClicks((clickList.data ?? []) as ClickEvent[]);
  }

  useEffect(() => {
    load();
    const timer = window.setInterval(load, REFRESH_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="container space-y-8 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold">Admin Dashboard</h1>
        <button
          onClick={() => supabase.auth.signOut()}
          className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
        >
          Sign out
        </button>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Could not load data: {error}</p>}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <StatCard label="Live visitors" value={stats?.live} />
        <StatCard label="Unique visitors" value={stats?.uniqueVisitors} />
        <StatCard label="Total page visits" value={stats?.totalPageViews} />
        <StatCard label="Visits today" value={stats?.todayPageViews} />
        <StatCard label="Bookings" value={stats?.totalBookings} />
      </div>

      <LiveVisitorsTable sessions={liveSessions} />
      <BookingsTable bookings={bookings} />
      <RecentClicksTable clicks={clicks} />
    </section>
  );
}
