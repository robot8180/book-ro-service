import { createClient } from "@supabase/supabase-js";

export const SUPABASE_URL = "https://dvweeomwdfytfsqlyvqy.supabase.co";

export const supabase = createClient(
  SUPABASE_URL,
  "sb_publishable_CMXAlACYMvIMALBpYnXC2Q_rrm2Zv7I",
);
