type SummaryInput = {
  title: string;
  source?: string;
  content: string;
};

export async function summarizeWithOpenAI(input: SummaryInput) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return {
      provider: "fallback",
      summary: input.content.slice(0, 220),
      opportunityScore: 75,
      marketingImpact: "Use this story as a buyer-education post and connect it to solar savings, backup power, or policy urgency.",
    };
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "You analyze solar industry news for cross-border marketers. Return compact JSON only.",
        },
        {
          role: "user",
          content: JSON.stringify({
            task: "Summarize this article in about 100 Chinese characters, score the marketing opportunity from 0-100, and explain impact for solar sales or cross-border marketing.",
            article: input,
          }),
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "solar_news_summary",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              summary: { type: "string" },
              opportunityScore: { type: "number" },
              marketingImpact: { type: "string" },
            },
            required: ["summary", "opportunityScore", "marketingImpact"],
          },
        },
      },
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed: ${response.status}`);
  }

  const payload = (await response.json()) as { output_text?: string };
  return {
    provider: "openai",
    ...JSON.parse(payload.output_text ?? "{}"),
  };
}
