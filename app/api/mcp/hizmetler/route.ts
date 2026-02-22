import { answerServices } from "@/mcp";

export async function POST(req: Request) {
  const body = (await req.json()) as { question?: string };
  const question = body?.question?.trim();

  if (!question) {
    return Response.json({ error: "question_required" }, { status: 400 });
  }

  const result = await answerServices(question);
  return Response.json(result);
}
