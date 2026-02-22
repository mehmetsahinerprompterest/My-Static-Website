type QuotePayload = {
  name: string;
  email: string;
  projectType?: string;
  budgetRange?: string;
  timeline?: string;
  notes?: string;
};

function buildSummary(payload: QuotePayload) {
  const lines = [
    `Isim: ${payload.name}`,
    `E-posta: ${payload.email}`,
    `Proje Tipi: ${payload.projectType || "-"}`,
    `Butce: ${payload.budgetRange || "-"}`,
    `Zaman: ${payload.timeline || "-"}`,
    `Notlar: ${payload.notes || "-"}`,
  ];
  return lines.join("\n");
}

export async function sendQuote(payload: QuotePayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.RESEND_TO || "mehmet@prompterest.ai";
  const from = process.env.RESEND_FROM || "onboarding@resend.dev";

  if (!apiKey) {
    return { ok: false, error: "resend_not_configured", summary: buildSummary(payload) };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject: "Yeni Teklif Talebi",
      text: buildSummary(payload),
    }),
  });

  if (!res.ok) {
    return { ok: false, error: "resend_failed", summary: buildSummary(payload) };
  }

  return { ok: true, error: null, summary: buildSummary(payload) };
}
