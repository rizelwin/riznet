import { Metadata } from "next";
import BookingClient from "./BookingClient";

export const metadata: Metadata = {
  title: "Booking a Service | Riz.Net Documentation",
  description: "Learn how to book a repair service at Riz.Net. Step-by-step guide for smartphone, laptop, and PC repair booking via WhatsApp or online.",
  openGraph: {
    title: "Booking a Service | Riz.Net Documentation",
    description: "Easy booking process for professional repair services. 24/7 WhatsApp support with 8-minute average response time.",
    images: ["/og.webp"],
  },
};

export default function BookingPage() {
  return <BookingClient />;
}