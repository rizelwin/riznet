import { Metadata } from "next";
import { tutorialsData, type TutorialArticle } from "./_data/tutorials-data";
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
  const localTutorials = tutorialsData;

  const formattedTutorials = localTutorials.map((item) => ({
    id: item.id,
    slug: item.id,
    title: item.title,
    excerpt: item.excerpt,
    cover_image: item.thumbnail,
    category: item.category,
    tags: item.tags,
    read_time: item.readTime,
    views: item.views,
    created_at: item.publishedAt,
    author: {
      name: item.author,
      avatar: undefined,
    },
  }));

  const uniqueCategories = Array.from(
    new Set(localTutorials.map((t) => t.category))
  ).map((cat) => ({
    id: cat,
    name: cat.charAt(0).toUpperCase() + cat.slice(1).replace("-", " "),
    slug: cat,
    icon: undefined,
  }));

  return (
    <TutorialsClient 
      initialTutorials={formattedTutorials} 
      categories={uniqueCategories} 
    />
  );
}