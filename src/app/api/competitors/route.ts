import { competitors } from "@/lib/data";

export async function GET() {
  return Response.json({
    provider: "mock",
    competitors,
  });
}
