'use client';

import { useState } from 'react';
import { Header } from '@/components/ui/header';
import { Button } from '@/components/ui/button';

type QuoteResponse = {
  ok?: boolean;
  summary?: string;
  error?: string | null;
};

export default function TeklifAlPage() {
  const steps = ['Proje Tipi', 'Butce', 'Zaman', 'Iletisim'];
  const projectOptions = [
    'Kurumsal web',
    'E-ticaret',
    'SaaS / Uygulama',
    'Otomasyon',
    'Bilmiyorum',
  ];
  const budgetOptions = ['0-50k', '50-150k', '150k+', 'Bilmiyorum'];
  const timelineOptions = ['2-4 hafta', '1-2 ay', '3+ ay', 'Esnek'];

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [timeline, setTimeline] = useState('');
  const [notes, setNotes] = useState('');
  const [result, setResult] = useState<QuoteResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/mcp/teklif-al', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          projectType,
          budgetRange,
          timeline,
          notes,
        }),
      });

      const data = (await res.json()) as QuoteResponse;
      if (!res.ok) {
        throw new Error(data.error || 'Sunucu hatasi');
      }

      setResult(data);
      setStep(0);
      setName('');
      setEmail('');
      setProjectType('');
      setBudgetRange('');
      setTimeline('');
      setNotes('');
    } catch (err) {
      setError('Teklif gonderilemedi.');
    } finally {
      setLoading(false);
    }
  };

  const summary = [
    `Proje Tipi: ${projectType || '-'}`,
    `Butce: ${budgetRange || '-'}`,
    `Zaman: ${timeline || '-'}`,
    `Isim: ${name || '-'}`,
    `E-posta: ${email || '-'}`,
    `Notlar: ${notes || '-'}`,
  ];

  const offerMessage =
    "Merhaba, teklif talebinizi aldik. Paylastiginiz bilgilere gore en kisa surede size geri donus yapacagiz. " +
    "Detaylar: Proje tipi: " +
    (projectType || '-') +
    ", Butce: " +
    (budgetRange || '-') +
    ", Zaman: " +
    (timeline || '-') +
    "." +
    (notes ? " Ek not: " + notes + "." : "");

  const responseMessage =
    "Mesajiniz bize ulasti. En kisa zamanda ben veya ekibim size geri donus yapacagiz.";

  const nextDisabled =
    (step === 0 && !projectType) ||
    (step === 1 && !budgetRange) ||
    (step === 2 && !timeline);

  const canSubmit =
    name && email && projectType && budgetRange && timeline;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-12">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Teklif Al</h1>
          <p className="mt-2 text-muted-foreground">
            Kisa sorularla ihtiyaci netlestiriyor, kurumsal bir ozet ve mesaj olusturuyoruz.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {steps.map((label, index) => (
            <span
              key={label}
              className={
                index === step ? 'rounded-full bg-foreground px-2 py-1 text-background' : 'px-2 py-1'
              }
            >
              {label}
            </span>
          ))}
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {step === 0 && (
            <div className="grid gap-3 md:grid-cols-2">
              {projectOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={
                    projectType === option
                      ? 'rounded-xl border border-foreground bg-foreground text-background px-4 py-3 text-left'
                      : 'rounded-xl border bg-card px-4 py-3 text-left'
                  }
                  onClick={() => setProjectType(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-3 md:grid-cols-2">
              {budgetOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={
                    budgetRange === option
                      ? 'rounded-xl border border-foreground bg-foreground text-background px-4 py-3 text-left'
                      : 'rounded-xl border bg-card px-4 py-3 text-left'
                  }
                  onClick={() => setBudgetRange(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-3 md:grid-cols-2">
              {timelineOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={
                    timeline === option
                      ? 'rounded-xl border border-foreground bg-foreground text-background px-4 py-3 text-left'
                      : 'rounded-xl border bg-card px-4 py-3 text-left'
                  }
                  onClick={() => setTimeline(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm">
                Isim Soyisim
                <input
                  className="h-11 rounded-md border bg-background px-3"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                E-posta
                <input
                  type="email"
                  className="h-11 rounded-md border bg-background px-3"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm md:col-span-2">
                Notlar
                <textarea
                  className="min-h-[120px] rounded-md border bg-background p-3"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </label>
              <div className="md:col-span-2 rounded-xl border bg-card p-4 text-xs text-muted-foreground">
                <p className="mb-2 text-sm font-medium text-foreground">Talep ozeti</p>
                {summary.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <Button
              type="button"
              variant="outline"
              disabled={step === 0}
              onClick={() => setStep((prev) => Math.max(0, prev - 1))}
            >
              Geri
            </Button>
            {step < 3 ? (
              <Button type="button" disabled={nextDisabled} onClick={() => setStep((prev) => prev + 1)}>
                Devam
              </Button>
            ) : (
              <Button type="submit" disabled={loading || !canSubmit}>
                {loading ? 'Gonderiliyor...' : 'Teklif Gonder'}
              </Button>
            )}
          </div>
        </form>

        {error && <p className="text-sm text-destructive">{error}</p>}
        {result?.summary && (
          <div className="rounded-xl border bg-card p-4">
            <p className="text-sm font-medium">Ozet</p>
            <pre className="mt-2 whitespace-pre-wrap text-xs text-muted-foreground">
              {result.summary}
            </pre>
            <div className="mt-4 rounded-lg border bg-background p-3">
              <p className="text-sm font-medium">Gonderilen mesaj</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {offerMessage}
              </p>
            </div>
            {result.ok && (
              <div className="mt-3 rounded-lg border bg-background p-3">
                <p className="text-sm font-medium">Musteri cevabi</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {responseMessage}
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
