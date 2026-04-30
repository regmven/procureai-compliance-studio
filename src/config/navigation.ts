import { Bell, FileCheck2, LayoutDashboard, Settings, ShieldCheck, Users } from "lucide-react";

export const appNavigation = [
  { label: "Command Center", href: "/app", icon: LayoutDashboard },
  { label: "Review Wizard", href: "/app/onboarding", icon: ShieldCheck },
  { label: "Reviewer Teams", href: "/app/settings/team", icon: Users },
  { label: "Approvals", href: "/app/settings/billing", icon: FileCheck2 },
  { label: "Alerts", href: "/app/settings/profile", icon: Bell },
  { label: "Settings", href: "/app/settings/profile", icon: Settings },
] as const;

export const settingsNavigation = [
  { label: "Profile", href: "/app/settings/profile" },
  { label: "Teams", href: "/app/settings/team" },
  { label: "Approvals", href: "/app/settings/billing" },
] as const;

export const marketingTabs = [
  { label: "Compliance Score", value: "overview" },
  { label: "Evidence Pipeline", value: "pipeline" },
  { label: "Review Activity", value: "activity" },
] as const;
