import type { Lead } from "@/lib/admin-data";

const HEADERS = [
  "Submitted",
  "Name",
  "Phone",
  "Area",
  "Service",
  "Status",
  "Source",
  "Campaign",
  "Landing page",
  "Assigned to",
  "Follow-up",
  "Notes",
];

function cell(value: string | null | undefined) {
  let text = value ?? "";
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export function leadsToCsv(leads: Lead[]) {
  const rows = leads.map((l) =>
    [
      l.created_at,
      l.name,
      l.phone,
      l.location,
      l.service_type,
      l.status,
      l.source,
      l.campaign,
      l.landing_page,
      l.assigned_to,
      l.follow_up_at,
      l.notes,
    ]
      .map(cell)
      .join(","),
  );
  return [HEADERS.map(cell).join(","), ...rows].join("\n");
}

export function downloadCsv(csv: string, filename: string) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
