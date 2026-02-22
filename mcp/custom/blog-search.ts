import fs from "fs/promises";
import path from "path";

export type BlogPost = {
  title: string;
  slug: string;
  summary: string;
  tags: string[];
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

type Frontmatter = {
  title?: string;
  summary?: string;
  description?: string;
  tags?: string[];
};

function parseFrontmatter(raw: string): { frontmatter: Frontmatter; body: string } {
  if (!raw.startsWith("---")) return { frontmatter: {}, body: raw };

  const end = raw.indexOf("---", 3);
  if (end === -1) return { frontmatter: {}, body: raw };

  const block = raw.slice(3, end).trim();
  const body = raw.slice(end + 3).trim();
  const frontmatter: Frontmatter = {};

  block.split("\n").forEach((line) => {
    const [key, ...rest] = line.split(":" );
    if (!key || rest.length === 0) return;
    const value = rest.join(":").trim();

    if (key === "title") frontmatter.title = value;
    if (key === "summary") frontmatter.summary = value;
    if (key === "description") frontmatter.description = value;
    if (key === "tags") {
      frontmatter.tags = value
        .replace("[", "")
        .replace("]", "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);
    }
  });

  return { frontmatter, body };
}

function extractTitle(body: string) {
  const match = body.match(/^#\s+(.+)$/m);
  return match?.[1]?.trim() || "";
}

function extractSummary(body: string) {
  const paragraph = body
    .replace(/\r/g, "")
    .split("\n\n")
    .map((chunk) => chunk.replace(/[#>*_`]/g, "").trim())
    .find((chunk) => chunk.length > 0);
  return paragraph || "";
}

async function loadPosts(): Promise<BlogPost[]> {
  try {
    const files = await fs.readdir(BLOG_DIR);
    const mdxFiles = files.filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

    const posts = await Promise.all(
      mdxFiles.map(async (file) => {
        const slug = file.replace(/\.(mdx|md)$/i, "");
        const raw = await fs.readFile(path.join(BLOG_DIR, file), "utf8");
        const { frontmatter, body } = parseFrontmatter(raw);
        const title = frontmatter.title || extractTitle(body) || slug;
        const summary = frontmatter.summary || frontmatter.description || extractSummary(body);
        const tags = frontmatter.tags || [];

        return { title, summary, tags, slug };
      })
    );

    return posts;
  } catch (err) {
    return [];
  }
}

export async function searchBlog(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const posts = await loadPosts();
  return posts.filter((post) => {
    const haystack = [post.title, post.summary, ...post.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
