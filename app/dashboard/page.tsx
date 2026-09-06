// app/dashboard/page.tsx
import { DashboardClient } from "./DashboardClient";
import { isDevMode } from "@/lib/dev-mode";

export const metadata = { 
  title: "Dashboard | Riz.Net",
  description: "Manage your workspace and monitor performance",
  robots: "noindex, nofollow",
};

export default function DashboardPage() {
  const devMode = isDevMode();
  return <DashboardClient devMode={devMode} />;
}