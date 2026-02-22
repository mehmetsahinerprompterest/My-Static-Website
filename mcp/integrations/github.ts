export type RepoSummary = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
};

export async function fetchGithubRepos(username: string, limit = 6) {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=${limit}&sort=updated`,
    { headers }
  );

  if (!res.ok) {
    return { repos: [] as RepoSummary[], error: "github_fetch_failed" };
  }

  const data = (await res.json()) as any[];
  const repos = data.map((repo) => ({
    name: repo.name,
    url: repo.html_url,
    description: repo.description,
    language: repo.language,
    stars: repo.stargazers_count,
    updatedAt: repo.updated_at,
  }));

  return { repos, error: null };
}
