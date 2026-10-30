import { useState } from "react";
import AdminSidebar, { MODULES, type ModuleKey } from "./AdminSidebar";
import OverviewView from "./views/OverviewView";
import LiveVisitorsView from "./views/LiveVisitorsView";
import LeadsView from "./views/LeadsView";
import FraudView from "./views/FraudView";
import ComingSoonView from "./views/ComingSoonView";

export default function AdminDashboard() {
  const [active, setActive] = useState<ModuleKey>("overview");
  const current = MODULES.find((m) => m.key === active) ?? MODULES[0];

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <AdminSidebar active={active} onSelect={setActive} />
      <main className="min-w-0 flex-1 p-4 sm:p-6 md:p-8">
        <div className="mx-auto max-w-7xl">{renderView(current.key, current.label)}</div>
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
    case "fraud":
      return <FraudView />;
    default:
      return <ComingSoonView title={label} />;
  }
}
