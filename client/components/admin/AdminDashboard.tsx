import { useState } from "react";
import AdminSidebar, { MODULES, type ModuleKey } from "./AdminSidebar";
import OverviewView from "./views/OverviewView";
import LiveVisitorsView from "./views/LiveVisitorsView";
import LeadsView from "./views/LeadsView";
import ComingSoonView from "./views/ComingSoonView";

export default function AdminDashboard() {
  const [active, setActive] = useState<ModuleKey>("overview");
  const current = MODULES.find((m) => m.key === active) ?? MODULES[0];

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <AdminSidebar active={active} onSelect={setActive} />
      <main className="min-w-0 flex-1 p-4 md:p-8">
        {renderView(current.key, current.label)}
      </main>
    </div>
  );
}

function renderView(key: ModuleKey, label: string) {
  switch (key) {
    case "overview":
      return <OverviewView />;
    case "live":
      return <LiveVisitorsView />;
    case "leads":
      return <LeadsView />;
    default:
      return <ComingSoonView title={label} />;
  }
}
