import { searchBlog } from "@/mcp";

export async function POST(req: Request) {
  const body = (await req.json()) as { query?: string };
  const query = body?.query?.trim() || "";
  const results = await searchBlog(query);
  return Response.json({ results });
}
