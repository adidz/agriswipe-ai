import type { AgriInsight, Category, SummarizeResponse } from "./types";
import { summarizeAgriNews, isOpenAIConfigured } from "./openai";

export async function enrichInsightWithAI(
  headline: string,
  rawContent: string,
  category: Category,
): Promise<SummarizeResponse> {
  if (!isOpenAIConfigured) {
    return generateFallbackSummary(headline, category);
  }

  return summarizeAgriNews(headline, rawContent, category);
}

function generateFallbackSummary(
  headline: string,
  category: Category,
): SummarizeResponse {
  const riskByCategory: Record<Category, "Low" | "Medium" | "High"> = {
    weather: "Medium",
    markets: "Medium",
    crops: "Low",
    technology: "Low",
    exports: "Medium",
    policy: "Medium",
  };

  return {
    summary: `${headline}. This development may affect regional agricultural operations in the coming weeks.`,
    farmerImpact:
      "Monitor local conditions and adjust operational plans as more details become available.",
    marketImpact:
      "Market participants should watch for follow-up reports that could shift commodity sentiment.",
    riskLevel: riskByCategory[category],
    confidence: 65,
  };
}

export function insightToDbRow(insight: AgriInsight) {
  return {
    id: insight.id,
    category: insight.category,
    headline: insight.headline,
    source: insight.source,
    published_at: insight.publishedAt,
    confidence: insight.confidence,
    raw_content: insight.rawContent ?? null,
    summary: insight.aiSummary.summary,
    farmer_impact: insight.aiSummary.farmerImpact,
    market_impact: insight.aiSummary.marketImpact,
    risk_level: insight.aiSummary.riskLevel,
  };
}
