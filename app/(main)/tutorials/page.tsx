import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import TutorialsClient from "./TutorialsClient";

export const metadata: Metadata = {
  title: "Tutorials & Guides | Riz.Net Official",
  description: "Step-by-step tutorials for smartphone repair, laptop maintenance, data recovery, and tech tips. Learn from ATEI-Certified technicians.",
  openGraph: {
    title: "Tutorials & Guides | Riz.Net Official",
    description: "Professional repair tutorials and tech guides by Rizelwinhaner.",
    images: ["/og.webp"],
  },
};

export default async function TutorialsPage() {
  // ✅ PERBAIKAN: Tambahkan 'await' di sini karena createClient() sekarang async di Next.js 15
  const supabase = await createClient();

  const { data: tutorials, error } = await supabase
    .from("articles")
    .select("*")
    .eq("category", "tutorial")
    .eq("published", true)
    .order("created_at", { ascending: false });

  const { data: categories } = await supabase
    .from("article_categories")
    .select("*")
    .order("name");

  return (
    <TutorialsClient 
      initialTutorials={tutorials || []} 
      categories={categories || []} 
    />
  );
}