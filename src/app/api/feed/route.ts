import { NextRequest, NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";
import type { AgriInsight, Category } from "@/lib/types";
import { fetchInsightsFromSupabase, isSupabaseConfigured } from "@/lib/supabase";

function loadMockData(): AgriInsight[] {
  const filePath = join(process.cwd(), "data", "agriNews.json");
  const raw = readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as AgriInsight[];
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const categoriesParam = searchParams.get("categories");
  const categories = categoriesParam
    ? (categoriesParam.split(",").filter(Boolean) as Category[])
    : undefined;

  let insights: AgriInsight[];

  if (isSupabaseConfigured) {
    const supabaseInsights = await fetchInsightsFromSupabase(categories);
    insights =
      supabaseInsights.length > 0 ? supabaseInsights : loadMockData();
  } else {
    insights = loadMockData();
  }

  if (categories && categories.length > 0) {
    insights = insights.filter((i) => categories.includes(i.category));
  }

  return NextResponse.json(insights);
}
