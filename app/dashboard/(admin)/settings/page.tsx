import { AdminSettingsPageClient } from "./AdminSettingsPageClient";

export const metadata = {
  title: "Admin Settings | Riz.Net Dashboard",
  description: "Manage workspace, security, system configuration, and compliance",
  robots: { index: false, follow: false }
};

export default function AdminSettingsPage() {
  return <AdminSettingsPageClient />;
}