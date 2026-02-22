'use client';

import { useState } from 'react';
import { Header } from '@/components/ui/header';
import { Button } from '@/components/ui/button';

type BlogPost = {
  title: string;
  slug: string;
  summary: string;
  tags: string[];
};

export default function BlogPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/mcp/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) throw new Error('Sunucu hatasi');
      const data = (await res.json()) as { results?: BlogPost[] };
      setResults(data.results || []);
    } catch (err) {
      setError('Arama basarisiz oldu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-12">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
          <p className="mt-2 text-muted-foreground">
            MCP blog arama ile yazi oneri.
          </p>
        </div>

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <input
            className="h-11 rounded-md border bg-background px-3 text-sm"
            placeholder="Ornek: nextjs"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            required
          />
          <div>
            <Button type="submit" disabled={loading}>
              {loading ? 'Araniyor...' : 'Ara'}
            </Button>
          </div>
        </form>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <div className="grid gap-4">
          {results.map((post) => (
            <div key={post.slug} className="rounded-xl border bg-card p-4">
              <h2 className="text-base font-semibold">{post.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{post.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-2 py-0.5 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
