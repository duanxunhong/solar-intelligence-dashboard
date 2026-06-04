import { getNewsArticles } from "@/lib/integrations";

export async function GET() {
  const news = await getNewsArticles();
  return Response.json({
    ...news,
    futureIntegrations: ["News API", "RSS Feeds", "OpenAI API"],
  });
}
