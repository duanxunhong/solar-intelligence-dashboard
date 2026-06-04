import { summarizeWithOpenAI } from "@/lib/openai";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { title?: string; source?: string; content?: string };
    if (!body.title || !body.content) {
      return Response.json({ error: "title and content are required" }, { status: 400 });
    }

    const result = await summarizeWithOpenAI({
      title: body.title,
      source: body.source,
      content: body.content,
    });

    return Response.json(result);
  } catch (error) {
    return Response.json(
      {
        error: error instanceof Error ? error.message : "AI summary failed",
      },
      { status: 500 },
    );
  }
}
