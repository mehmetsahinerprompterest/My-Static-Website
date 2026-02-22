import { fetchGithubRepos } from "@/mcp";

export async function GET() {
  const username = process.env.GITHUB_USERNAME || "mehmetsahiner";
  const { repos, error } = await fetchGithubRepos(username, 6);
  return Response.json({ repos, error });
}
