import { TrackingClient } from "./TrackingClient";

export const metadata = {
  title: "Track Service | Riz.Net Official",
  description: "Lacak status perbaikan perangkat Anda secara real-time di Riz.Net Official - Professional Phone & Laptop Repair",
  keywords: "tracking servis, lacak perbaikan, status servis, Riz.Net",
  openGraph: {
    title: "Track Service | Riz.Net Official",
    description: "Pantau progress perbaikan perangkat Anda secara real-time",
    type: "website",
  },
};

export default function TrackingPage() {
  return <TrackingClient />;
}