export type Category =
  | "weather"
  | "markets"
  | "crops"
  | "technology"
  | "exports"
  | "policy";

export type RiskLevel = "Low" | "Medium" | "High";

export type AlertType = "price" | "weather" | "export";

export interface AISummary {
  summary: string;
  farmerImpact: string;
  marketImpact: string;
  riskLevel: RiskLevel;
}

export interface AgriInsight {
  id: string;
  category: Category;
  headline: string;
  source: string;
  publishedAt: string;
  confidence: number;
  aiSummary: AISummary;
  rawContent?: string;
}

export interface SummarizeRequest {
  headline: string;
  rawContent: string;
  category: Category;
}

export interface SummarizeResponse extends AISummary {
  confidence: number;
}

export interface AlertSubscription {
  priceAlerts: boolean;
  weatherAlerts: boolean;
  exportNews: boolean;
}
