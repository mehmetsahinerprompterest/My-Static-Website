'use client';

import { useState } from 'react';
import { Header } from '@/components/ui/header';
import { Button } from '@/components/ui/button';

export default function IletisimPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [calLink, setCalLink] = useState<string | null>(null);
  const [assistantMessage, setAssistantMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setCalLink(null);
    setAssistantMessage(null);

    try {
      const res = await fetch('/api/mcp/iletisim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error('Sunucu hatasi');
      const data = (await res.json()) as { calLink?: string; assistantMessage?: string };
      setCalLink(data.calLink || null);
      setAssistantMessage(data.assistantMessage || null);
      setMessage('');
    } catch (err) {
      setError('Mesaj gonderilemedi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-12">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Iletisim</h1>
          <p className="mt-2 text-muted-foreground">
            Mesajin bana Telegram uzerinden iletilir. Randevu icin Cal linki doner.
          </p>
        </div>

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <input
            className="h-11 rounded-md border bg-background px-3 text-sm"
            placeholder="Isim Soyisim"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
          <input
            type="email"
            className="h-11 rounded-md border bg-background px-3 text-sm"
            placeholder="E-posta"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <textarea
            className="min-h-[120px] rounded-md border bg-background p-3 text-sm"
            placeholder="Mesajini yaz"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
          />
          <div>
            <Button type="submit" disabled={loading}>
              {loading ? 'Gonderiliyor...' : 'Mesaji Gonder'}
            </Button>
          </div>
        </form>

        {error && <p className="text-sm text-destructive">{error}</p>}
        {calLink && (
          <div className="rounded-xl border bg-card p-4">
            <p className="text-sm text-foreground">
              Randevu icin link: <a className="underline" href={calLink}>{calLink}</a>
            </p>
          </div>
        )}
        {assistantMessage && (
          <div className="rounded-xl border bg-card p-4">
            <p className="text-sm font-medium">Asistan mesaji (kopyala)</p>
            <p className="mt-2 text-sm text-muted-foreground">{assistantMessage}</p>
          </div>
        )}
      </main>
    </div>
  );
}
