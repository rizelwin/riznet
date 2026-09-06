// app/dashboard/layout.tsx
import { ReactNode } from "react";
import { DashboardLayout } from "./_components/layout/DashboardLayout";
import { isDevMode } from "@/lib/dev-mode";
import './dashboard.css';

export const metadata = {
  title: "Dashboard | Riz.Net",
  description: "Manage your workspace, services, and account settings",
  robots: "noindex, nofollow",
};

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayoutRoute({ children }: DashboardLayoutProps) {
  const devMode = isDevMode();
  
  return (
    <DashboardLayout devMode={devMode}>
      {children}
    </DashboardLayout>
  );
}