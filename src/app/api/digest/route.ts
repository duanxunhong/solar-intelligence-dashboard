import { generateDailyDigest } from "@/lib/digest";

export const dynamic = "force-dynamic";

export async function GET() {
  const digest = await generateDailyDigest();
  return Response.json(digest);
}
