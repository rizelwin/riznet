import { MaintenanceClient } from "./MaintenanceClient";

export const metadata = {
  title: "Maintenance | Riz.Net Dashboard",
  description: "Monitor system health and performance"
};

export default function MaintenancePage() {
  return <MaintenanceClient />;
}
