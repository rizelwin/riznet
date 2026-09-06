import { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import TutorialClient from "./TutorialClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  
  // ✅ PERBAIKAN: Tambahkan 'await' di sini
  const supabase = await createClient();

  const { data: tutorial } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("category", "tutorial")
    .single();

  if (!tutorial) return { title: "Tutorial Not Found" };

  return {
    title: `${tutorial.title} | Riz.Net Tutorials`,
    description: tutorial.excerpt || tutorial.description,
    openGraph: {
      title: tutorial.title,
      description: tutorial.excerpt || tutorial.description,
      images: [tutorial.cover_image || "/og.webp"],
      type: "article",
    },
  };
}

export default async function TutorialPage({ params }: Props) {
  const { slug } = await params;
  
  // ✅ PERBAIKAN: Tambahkan 'await' di sini
  const supabase = await createClient();

  const { data: tutorial, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("category", "tutorial")
    .single();

  if (error || !tutorial) {
    notFound();
  }

  // Fetch related tutorials
  const { data: related } = await supabase
    .from("articles")
    .select("*")
    .eq("category", tutorial.category)
    .eq("published", true)
    .neq("id", tutorial.id)
    .order("created_at", { ascending: false })
    .limit(3);

  // Increment view count
  await supabase
    .from("articles")
    .update({ views: (tutorial.views || 0) + 1 })
    .eq("id", tutorial.id);

  return <TutorialClient tutorial={tutorial} related={related || []} />;
}