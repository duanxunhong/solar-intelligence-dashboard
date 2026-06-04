import type { NewsCategory } from "@/lib/data";

export type IntelligenceArticle = {
  title: string;
  source: string;
  date: string;
  category: NewsCategory;
  summary: string;
  score: number;
  url?: string;
};

export type IntegrationStatus = {
  name: string;
  configured: boolean;
  detail: string;
};
