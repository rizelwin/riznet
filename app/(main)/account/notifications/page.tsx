import type { Metadata } from "next";
import { Suspense } from "react";
import NotificationsClient from "./NotificationsClient";

export const metadata: Metadata = {
  title: "Notifications | Account | Riz.Net",
  description: "Manage notification preferences",
  robots: { index: false, follow: false },
};

export default function NotificationsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <NotificationsClient />
    </Suspense>
  );
}
