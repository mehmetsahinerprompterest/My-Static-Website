'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/ui/header';

type Repo = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
};

export default function ProjelerPage() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/mcp/projeler');
        if (!res.ok) throw new Error('Sunucu hatasi');
        const data = (await res.json()) as { repos?: Repo[] };
        setRepos(data.repos || []);
      } catch (err) {
        setError('Projeler getirilemedi.');
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-12">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Projeler</h1>
          <p className="mt-2 text-muted-foreground">
            GitHub MCP ile canli repo listesi.
          </p>
        </div>

        {loading && <p className="text-sm text-muted-foreground">Yukleniyor...</p>}
        {error && <p className="text-sm text-destructive">{error}</p>}

        <div className="grid gap-4 md:grid-cols-2">
          {repos.map((repo) => (
            <a
              key={repo.name}
              className="rounded-xl border bg-card p-4 transition hover:border-foreground/40"
              href={repo.url}
              target="_blank"
              rel="noreferrer"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">{repo.name}</h2>
                <span className="text-xs text-muted-foreground">★ {repo.stars}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {repo.description || 'Aciklama yok'}
              </p>
              <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                <span>{repo.language || '—'}</span>
                <span>Guncel: {new Date(repo.updatedAt).toLocaleDateString('tr-TR')}</span>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
