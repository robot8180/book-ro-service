import {
  BarChart3,
  Bell,
  ClipboardList,
  Eye,
  FileText,
  Globe,
  LayoutDashboard,
  Megaphone,
  MousePointerClick,
  Plug,
  Radio,
  Route,
  ScrollText,
  Settings,
  ShieldAlert,
  Smartphone,
  Users,
} from "lucide-react";

export const MODULES = [
  { key: "overview", label: "Dashboard", group: "Overview", icon: LayoutDashboard, built: true, usesRange: true },
  { key: "live", label: "Live Visitors", group: "Analytics", icon: Radio, built: true, usesRange: false },
  { key: "intelligence", label: "Visitor Intelligence", group: "Analytics", icon: Eye, built: false, usesRange: false },
  { key: "traffic", label: "Traffic Analytics", group: "Analytics", icon: BarChart3, built: false, usesRange: false },
  { key: "pages", label: "Page Analytics", group: "Analytics", icon: FileText, built: false, usesRange: false },
  { key: "geo", label: "Geographic Analytics", group: "Analytics", icon: Globe, built: false, usesRange: false },
  { key: "devices", label: "Device Analytics", group: "Analytics", icon: Smartphone, built: false, usesRange: false },
  { key: "journey", label: "Visitor Journey", group: "Analytics", icon: Route, built: false, usesRange: false },
  { key: "leads", label: "Leads & Enquiries", group: "Conversions", icon: Users, built: true, usesRange: false },
  { key: "cta", label: "CTA Tracking", group: "Conversions", icon: MousePointerClick, built: false, usesRange: false },
  { key: "forms", label: "Form Analytics", group: "Conversions", icon: ClipboardList, built: false, usesRange: false },
  { key: "ads", label: "Google Ads", group: "Marketing", icon: Megaphone, built: false, usesRange: false },
  { key: "campaigns", label: "Campaign Analytics", group: "Marketing", icon: BarChart3, built: false, usesRange: false },
  { key: "fraud", label: "Fraud Detection", group: "Security", icon: ShieldAlert, built: true, usesRange: true },
  { key: "events", label: "Event Logs", group: "Security", icon: ScrollText, built: false, usesRange: false },
  { key: "notifications", label: "Notifications", group: "System", icon: Bell, built: false, usesRange: false },
  { key: "integrations", label: "Integrations", group: "System", icon: Plug, built: false, usesRange: false },
  { key: "settings", label: "Settings", group: "System", icon: Settings, built: false, usesRange: false },
] as const;

export type AdminModule = (typeof MODULES)[number];
export type ModuleKey = AdminModule["key"];

export const GROUPS = ["Overview", "Analytics", "Conversions", "Marketing", "Security", "System"] as const;
