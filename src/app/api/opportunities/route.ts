import { tiktokIdeas, topOpportunities } from "@/lib/data";

export async function GET() {
  return Response.json({
    provider: "mock",
    topOpportunities,
    tiktokIdeas,
  });
}
