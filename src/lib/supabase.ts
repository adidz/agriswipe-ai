import { createClient } from "@supabase/supabase-js";
import type { AgriInsight } from "./types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const isSupabaseConfigured =
  Boolean(supabaseUrl) && Boolean(supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function fetchInsightsFromSupabase(
  categories?: string[],
): Promise<AgriInsight[]> {
  if (!supabase) return [];

  let query = supabase
    .from("insights")
    .select("*")
    .order("published_at", { ascending: false });

  if (categories && categories.length > 0) {
    query = query.in("category", categories);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Supabase fetch error:", error.message);
    return [];
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    category: row.category,
    headline: row.headline,
    source: row.source,
    publishedAt: row.published_at,
    confidence: row.confidence,
    rawContent: row.raw_content ?? undefined,
    aiSummary: {
      summary: row.summary,
      farmerImpact: row.farmer_impact,
      marketImpact: row.market_impact,
      riskLevel: row.risk_level,
    },
  }));
}
