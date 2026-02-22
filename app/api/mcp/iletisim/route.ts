import { getCalLink, sendTelegramMessage } from "@/mcp";

export async function POST(req: Request) {
  const body = (await req.json()) as {
    name?: string;
    email?: string;
    message?: string;
  };
  const name = body?.name?.trim();
  const email = body?.email?.trim();
  const message = body?.message?.trim();

  if (!message || !name || !email) {
    return Response.json({ error: "message_required" }, { status: 400 });
  }

  const formatted = [
    `Isim: ${name}`,
    `E-posta: ${email}`,
    `Mesaj: ${message}`,
  ].join("\n");

  const calLink = getCalLink();
  const assistantMessage =
    "Merhaba " +
    name +
    ", mesajiniz icin tesekkurler.\n" +
    "Uygunsa kisa bir gorusme icin randevu alabilirsiniz: " +
    calLink +
    "\n" +
    "Ihtiyacinizi 2-3 cumle ile ozetler misiniz?";

  const telegram = await sendTelegramMessage(
    formatted + "\n\nAsistan yaniti (kopyala):\n" + assistantMessage
  );

  return Response.json({ telegram, calLink, assistantMessage });
}
