import { ActivityLogClient } from "./ActivityLogClient";

export const metadata = {
  title: "Activity Log | Riz.Net Dashboard",
  description: "Track all system and user activities in real-time",
};

export default function ActivityPage() {
  return <ActivityLogClient/>;
}