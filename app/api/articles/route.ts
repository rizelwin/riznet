// app/api/articles/route.ts
export const dynamic = 'force-dynamic';
import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");
    const limit = searchParams.get("limit");
    const tags = searchParams.get("tags");

    const supabase = await createClient();


    if (slug) {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (error || !data) {
        return NextResponse.json(
          { error: "Article not found" },
          { status: 404 }
        );
      }


      try {
        await supabase
          .from("articles")
          .update({ views: (data.views ?? 0) + 1 })
          .eq("id", data.id);
      } catch (err) {
        console.warn("Failed to update view count:", err);
      }

      return NextResponse.json({ article: data });
    }


    let query = supabase
      .from("articles")
      .select("*")
      .eq("is_published", true)
      .order("published_at", { ascending: false });

    if (tags) {
      const tagList = tags.split(',').map(t => t.trim()).filter(Boolean);
      query = query.overlaps("tags", tagList);
    }

    if (limit) {
      const limitNum = parseInt(limit, 10);
      if (!isNaN(limitNum) && limitNum > 0) {
        query = query.limit(limitNum);
      }
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Failed to fetch articles" },
        { status: 500 }
      );
    }

    return NextResponse.json({ articles: data || [] });
  } catch (error) {
    console.error("Error fetching articles:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}