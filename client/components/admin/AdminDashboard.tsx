import { useState } from "react";
import type { Range } from "@/lib/admin-data";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import { MODULES, type ModuleKey } from "./modules";
import OverviewView from "./views/OverviewView";
import LiveVisitorsView from "./views/LiveVisitorsView";
import LeadsView from "./views/LeadsView";
import FraudView from "./views/FraudView";
import ComingSoonView from "./views/ComingSoonView";

const ADMIN_FONT = { fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' };

export default function AdminDashboard() {
  const [active, setActive] = useState<ModuleKey>("overview");
  const [range, setRange] = useState<Range>("7d");
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 1280);
  const [mobileOpen, setMobileOpen] = useState(false);

  const current = MODULES.find((m) => m.key === active) ?? MODULES[0];

  function select(key: ModuleKey) {
    setActive(key);
    setMobileOpen(false);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased" style={ADMIN_FONT}>
      <AdminSidebar
        active={active}
        onSelect={select}
        collapsed={collapsed}
        onToggleCollapsed={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className={`min-h-screen transition-[padding] duration-300 ease-out ${collapsed ? "md:pl-[72px]" : "md:pl-[250px]"}`}>
        <AdminHeader
          module={current}
          range={range}
          onRangeChange={setRange}
          onSelect={select}
          onOpenMenu={() => setMobileOpen(true)}
        />
        <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
          {renderView(current.key, current.label, range, select)}
        </main>
      </div>
    </div>
  );
}

function renderView(key: ModuleKey, label: string, range: Range, onNavigate: (key: ModuleKey) => void) {
  switch (key) {
    case "overview":
      return <OverviewView range={range} onNavigate={onNavigate} />;
    case "live":
      return <LiveVisitorsView />;
    case "leads":
      return <LeadsView />;
    case "fraud":
      return <FraudView range={range} />;
    default:
      return <ComingSoonView title={label} />;
  }
}
