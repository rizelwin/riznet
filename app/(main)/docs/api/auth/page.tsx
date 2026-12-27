import { Metadata } from "next";
import AuthClient from "./AuthClient";

export const metadata: Metadata = {
  title: "API Authentication | Riz.Net Documentation",
  description: "Learn how to authenticate with the Riz.Net API using Bearer tokens and API keys. Secure your integration with best practices and environment variables.",
  openGraph: {
    title: "API Authentication | Riz.Net Docs",
    description: "Complete guide to API authentication, generating keys, and security best practices.",
    images: ["/og.webp"],
  },
};

export default function AuthPage() {
  return <AuthClient />;
}