import { articles, newsCategories, type NewsCategory } from "@/lib/data";
import type { IntegrationStatus, IntelligenceArticle } from "@/lib/types";

const solarTerms = [
  "solar",
  "photovoltaic",
  "pv",
  "battery",
  "storage",
  "blackout",
  "electricity price",
  "subsidy",
  "incentive",
  "renewable",
  "power outage",
];

function cleanText(value: string) {
  return decodeXml(value)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'");
}

function tagValue(block: string, tag: string) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? cleanText(match[1]) : "";
}

function attrValue(block: string, tag: string, attr: string) {
  const match = block.match(new RegExp(`<${tag}[^>]*${attr}=["']([^"']+)["'][^>]*>`, "i"));
  return match ? cleanText(match[1]) : "";
}

function categorize(text: string): NewsCategory {
  const value = text.toLowerCase();
  if (/(storage|battery|bess|powerwall|megapack|lfp)/.test(value)) return "Energy Storage";
  if (/(price|tariff|bill|tou|rate|negative price)/.test(value)) return "Electricity Prices";
  if (/(blackout|outage|load-shedding|load shedding|grid failure)/.test(value)) return "Blackouts";
  if (/(subsidy|incentive|tax credit|ira|policy|grant|rebate)/.test(value)) return "Government Incentives";
  return "Solar Energy";
}

function scoreArticle(article: Pick<IntelligenceArticle, "title" | "summary" | "category">) {
  const text = `${article.title} ${article.summary}`.toLowerCase();
  let score = 62;
  for (const term of solarTerms) {
    if (text.includes(term)) score += 4;
  }
  if (article.category === "Government Incentives" || article.category === "Blackouts") score += 8;
  if (article.category === "Energy Storage") score += 6;
  return Math.min(score, 98);
}

function normalizeDate(value: string) {
  const parsed = value ? new Date(value) : new Date();
  if (Number.isNaN(parsed.getTime())) return new Date().toISOString().slice(0, 10);
  return parsed.toISOString().slice(0, 10);
}

function dedupeArticles(items: IntelligenceArticle[]) {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function parseRssFeed(xml: string, sourceUrl: string): IntelligenceArticle[] {
  const blocks = xml.match(/<item[\s\S]*?<\/item>|<entry[\s\S]*?<\/entry>/gi) ?? [];
  const host = new URL(sourceUrl).hostname.replace(/^www\./, "");

  return blocks.map((block) => {
    const title = tagValue(block, "title");
    const description = tagValue(block, "description") || tagValue(block, "summary") || tagValue(block, "content");
    const date = tagValue(block, "pubDate") || tagValue(block, "published") || tagValue(block, "updated");
    const link = tagValue(block, "link") || attrValue(block, "link", "href");
    const category = categorize(`${title} ${description}`);
    const article = {
      title,
      source: host,
      date: normalizeDate(date),
      category,
      summary: description.slice(0, 260) || "Market update detected from a configured RSS feed.",
      score: 0,
      url: link,
    };

    return { ...article, score: scoreArticle(article) };
  });
}

async function fetchRssArticles(): Promise<IntelligenceArticle[]> {
  const feedList = process.env.SOLAR_RSS_FEEDS?.split(",").map((feed) => feed.trim()).filter(Boolean) ?? [];
  if (feedList.length === 0) return [];

  const responses = await Promise.allSettled(
    feedList.map(async (feed) => {
      const response = await fetch(feed, {
        headers: { "User-Agent": "Solar Intelligence Dashboard/0.1" },
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error(`Feed failed: ${feed}`);
      return parseRssFeed(await response.text(), feed);
    }),
  );

  return responses.flatMap((result) => (result.status === "fulfilled" ? result.value : []));
}

async function fetchNewsApiArticles(): Promise<IntelligenceArticle[]> {
  const key = process.env.NEWS_API_KEY;
  if (!key) return [];

  const query = encodeURIComponent(
    '(solar OR photovoltaic OR "energy storage" OR battery OR blackout OR "electricity prices" OR "solar subsidy")',
  );
  const url = `https://newsapi.org/v2/everything?q=${query}&language=en&pageSize=20&sortBy=publishedAt&apiKey=${key}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) return [];
  const payload = (await response.json()) as {
    articles?: Array<{
      title?: string;
      source?: { name?: string };
      publishedAt?: string;
      description?: string;
      content?: string;
      url?: string;
    }>;
  };

  return (payload.articles ?? []).map((item) => {
    const summary = item.description || item.content || "News API market update.";
    const category = categorize(`${item.title ?? ""} ${summary}`);
    const article = {
      title: item.title ?? "Untitled market update",
      source: item.source?.name ?? "News API",
      date: normalizeDate(item.publishedAt ?? ""),
      category,
      summary: cleanText(summary).slice(0, 260),
      score: 0,
      url: item.url,
    };

    return { ...article, score: scoreArticle(article) };
  });
}

export async function getNewsArticles(): Promise<{ provider: string; articles: IntelligenceArticle[] }> {
  const [newsApiArticles, rssArticles] = await Promise.all([fetchNewsApiArticles(), fetchRssArticles()]);
  const liveArticles = dedupeArticles([...newsApiArticles, ...rssArticles])
    .filter((article) => article.title && newsCategories.includes(article.category))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  if (liveArticles.length > 0) {
    return {
      provider: newsApiArticles.length > 0 ? "newsapi/rss" : "rss",
      articles: liveArticles,
    };
  }

  return {
    provider: "mock",
    articles,
  };
}

export function getIntegrationStatus(): IntegrationStatus[] {
  return [
    {
      name: "OpenAI API",
      configured: Boolean(process.env.OPENAI_API_KEY),
      detail: process.env.OPENAI_API_KEY ? "Ready for AI summaries and content generation" : "Set OPENAI_API_KEY",
    },
    {
      name: "News API",
      configured: Boolean(process.env.NEWS_API_KEY),
      detail: process.env.NEWS_API_KEY ? "Ready for live article search" : "Set NEWS_API_KEY",
    },
    {
      name: "RSS Feeds",
      configured: Boolean(process.env.SOLAR_RSS_FEEDS),
      detail: process.env.SOLAR_RSS_FEEDS ? "Configured feed list detected" : "Set SOLAR_RSS_FEEDS",
    },
  ];
}
