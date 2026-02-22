import { sendQuote } from "@/mcp";

type QuotePayload = {
  name?: string;
  email?: string;
  projectType?: string;
  budgetRange?: string;
  timeline?: string;
  notes?: string;
};

export async function POST(req: Request) {
  const body = (await req.json()) as QuotePayload;
  const name = body?.name?.trim();
  const email = body?.email?.trim();

  if (!name || !email) {
    return Response.json({ error: "name_and_email_required" }, { status: 400 });
  }

  const result = await sendQuote({
    name,
    email,
    projectType: body.projectType,
    budgetRange: body.budgetRange,
    timeline: body.timeline,
    notes: body.notes,
  });

  return Response.json(result);
}
