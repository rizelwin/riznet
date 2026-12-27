import { AnnouncementsClient } from "./AnnouncementsClient";

export const metadata = {
  title: "Announcements | Riz.Net Dashboard",
  description: "Manage system announcements and notifications"
};

export default function AnnouncementsPage() {
  return <AnnouncementsClient />;
}
