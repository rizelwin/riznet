
import type { Metadata } from "next";
import "./SurveyClient.module.css";

export const metadata: Metadata = {
  title: "RizNet Survey Portal",
  description:
    "Portal survei RizNet untuk mengumpulkan masukan secara transparan dan meningkatkan pengalaman digital.",
  applicationName: "RizNet Survey Portal",

  alternates: {
    canonical: "https://riznetofficial.com/survei-riznet",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    title: "RizNet Survey Portal",
    description:
      "Bagikan pendapat Anda melalui survei singkat dari RizNet.",
    url: "https://riznetofficial.com/survei-riznet",
    siteName: "RizNet",
  },
};

export default function SurveyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
