'use client';

import { useState } from 'react';
import { Header } from '@/components/ui/header';
import { Button } from '@/components/ui/button';

export default function HakkimdaPage() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [source, setSource] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const quickQuestions = [
    'Mehmet Sahiner kimdir?',
    'Hangi hizmetleri veriyor?',
    'Hangi projeler uzerinde calisti?',
    'Calisma sekli nasil?',
  ];

  const askQuestion = async (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    setAnswer(null);
    setSource(null);
    setQuestion(q);

    try {
      const res = await fetch('/api/mcp/hakkimda', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      });

      if (!res.ok) {
        throw new Error('Sunucu hatasi');
      }

      const data = (await res.json()) as { answer?: string; source?: string };
      setAnswer(data.answer || 'Cevap alinamadi.');
      setSource(data.source || null);
    } catch (err) {
      setError('Bir hata olustu. Lutfen tekrar dene.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void askQuestion(question);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-12">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Hakkimda</h1>
          <p className="mt-2 text-muted-foreground">
            Mehmet Sahiner hakkinda soru sor. MCP agent bu soruya cevap verir.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {quickQuestions.map((item) => (
            <button
              key={item}
              type="button"
              className="rounded-xl border bg-card p-4 text-left text-sm transition hover:border-foreground/40"
              onClick={() => void askQuestion(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <input
            className="h-11 rounded-md border bg-background px-3 text-sm"
            placeholder="Ornek: Mehmet kimdir?"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            required
          />
          <div>
            <Button type="submit" disabled={loading}>
              {loading ? 'Cevaplaniyor...' : 'Soruyu Gonder'}
            </Button>
          </div>
        </form>

        {error && <p className="text-sm text-destructive">{error}</p>}
        {answer && (
          <div className="rounded-xl border bg-card p-4">
            {source && (
              <p className="mb-2 text-xs text-muted-foreground">
                Kaynak: {source === 'gemini' ? 'Gemini' : 'Fallback'}
              </p>
            )}
            <p className="text-sm text-foreground">{answer}</p>
          </div>
        )}
      </main>
    </div>
  );
}
