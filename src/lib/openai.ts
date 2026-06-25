import OpenAI from "openai";
import type { Category, SummarizeResponse } from "./types";

const apiKey = process.env.OPENAI_API_KEY;

export const isOpenAIConfigured = Boolean(apiKey);

export const openai = isOpenAIConfigured
  ? new OpenAI({ apiKey })
  : null;

const SUMMARIZE_SYSTEM_PROMPT = `You are an agricultural intelligence analyst. 
Summarize news for farmers, agronomists, and grain traders.
Always respond with valid JSON only, no markdown.`;

export async function summarizeAgriNews(
  headline: string,
  rawContent: string,
  category: Category,
): Promise<SummarizeResponse> {
  if (!openai) {
    throw new Error("OpenAI API key is not configured");
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.3,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SUMMARIZE_SYSTEM_PROMPT },
      {
        role: "user",
        content: `Category: ${category}
Headline: ${headline}
Content: ${rawContent}

Generate a JSON object with:
- summary: exactly 2 sentences summarizing the news
- farmerImpact: practical impact for farmers (1-2 sentences)
- marketImpact: market/commodity impact (1-2 sentences)
- riskLevel: "Low", "Medium", or "High"
- confidence: number 0-100 representing confidence in the analysis`,
      },
    ],
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Empty response from OpenAI");
  }

  const parsed = JSON.parse(content) as SummarizeResponse;
  return {
    summary: parsed.summary,
    farmerImpact: parsed.farmerImpact,
    marketImpact: parsed.marketImpact,
    riskLevel: parsed.riskLevel,
    confidence: Math.min(100, Math.max(0, parsed.confidence ?? 75)),
  };
}
