import { Metadata } from "next";
import EndpointsClient from "./EndpointsClient";

export const metadata: Metadata = {
  title: "API Endpoints Reference | Riz.Net Documentation",
  description: "Complete reference for all Riz.Net API endpoints including services, bookings, tracking, and warranty checks. Includes request/response examples.",
  openGraph: {
    title: "API Endpoints Reference | Riz.Net Docs",
    description: "Browse all available REST API endpoints with detailed parameters and response schemas.",
    images: ["/og.webp"],
  },
};

export default function EndpointsPage() {
  return <EndpointsClient />;
}