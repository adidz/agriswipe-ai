import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import type { Category } from "@/lib/types";
import { enrichInsightWithAI, insightToDbRow } from "@/lib/ai-summarizer";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface IngestRequest {
  headline: string;
  rawContent: string;
  category: Category;
  source: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as IngestRequest;

    if (!body.headline || !body.rawContent || !body.category || !body.source) {
      return NextResponse.json(
        { error: "headline, rawContent, category, and source are required" },
        { status: 400 },
      );
    }

    const aiResult = await enrichInsightWithAI(
      body.headline,
      body.rawContent,
      body.category,
    );

    const insight = {
      id: randomUUID(),
      category: body.category,
      headline: body.headline,
      source: body.source,
      publishedAt: new Date().toISOString(),
      confidence: aiResult.confidence,
      rawContent: body.rawContent,
      aiSummary: {
        summary: aiResult.summary,
        farmerImpact: aiResult.farmerImpact,
        marketImpact: aiResult.marketImpact,
        riskLevel: aiResult.riskLevel,
      },
    };

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from("insights")
        .insert(insightToDbRow(insight));

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json(insight, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Ingest failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
