import { NextRequest, NextResponse } from "next/server";
import type { SummarizeRequest } from "@/lib/types";
import { enrichInsightWithAI } from "@/lib/ai-summarizer";
import { isOpenAIConfigured } from "@/lib/openai";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as SummarizeRequest;

    if (!body.headline || !body.rawContent || !body.category) {
      return NextResponse.json(
        { error: "headline, rawContent, and category are required" },
        { status: 400 },
      );
    }

    const result = await enrichInsightWithAI(
      body.headline,
      body.rawContent,
      body.category,
    );

    return NextResponse.json({
      ...result,
      source: isOpenAIConfigured ? "openai" : "fallback",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Summarization failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
