import type { LeadStatus } from "@/lib/admin-data";
import type { PillTone } from "./table";

export const LEAD_TONE: Record<LeadStatus, PillTone> = {
  new: "sky",
  contacted: "violet",
  interested: "amber",
  follow_up: "amber",
  converted: "emerald",
  not_interested: "slate",
  invalid: "slate",
  spam: "red",
};
