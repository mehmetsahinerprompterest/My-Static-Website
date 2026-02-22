import { sendTelegramMessage } from "@/mcp";

export async function POST(req: Request) {
  const secret = process.env.CAL_COM_WEBHOOK_SECRET;
  const headerSecret = req.headers.get("x-cal-secret");

  if (secret && headerSecret !== secret) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  const payload = (await req.json()) as any;
  const eventTitle = payload?.payload?.eventType?.title || "Cal.com booking";
  const start = payload?.payload?.startTime || "";
  const attendee = payload?.payload?.attendees?.[0]?.email || "";

  const message = [
    "Yeni randevu alindi:",
    `Baslik: ${eventTitle}`,
    start ? `Baslangic: ${start}` : "",
    attendee ? `E-posta: ${attendee}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const telegram = await sendTelegramMessage(message);
  return Response.json({ ok: true, telegram });
}
