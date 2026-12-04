import { createClient } from "@supabase/supabase-js";

// Supabase project for BOOK RO SERVICE (bookings, tracking, admin panel).
// The publishable key is meant to be public; data is protected by row level security.
// Setup steps for a new project: supabase/SETUP.md
export const SUPABASE_URL = "https://qhdwbhlyumvnwhtegtgo.supabase.co";

export const supabase = createClient(SUPABASE_URL, "sb_publishable_-VK9R4NdBTnAzXnBwf3xCg_7FfOJlHx");
