"use client";

import { AdminGuard } from "@/components/AdminGuard";
import { AdminSettingsPageClient } from "./AdminSettingsPageClient";

export default function AdminSettingsPage() {
  return (
    <AdminGuard redirectTo="/dashboard">
      <AdminSettingsPageClient/>
    </AdminGuard>
  );
}