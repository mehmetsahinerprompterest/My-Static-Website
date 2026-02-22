import { getCalLink } from "@/mcp";
import { sendTelegramToChat } from "@/mcp/integrations/telegram";

export async function POST(req: Request) {
  const body = (await req.json()) as {
    message?: { chat?: { id?: number }; text?: string; from?: { first_name?: string } };
  };

  const chatId = body?.message?.chat?.id;
  if (!chatId) {
    return Response.json({ ok: true });
  }

  const name = body?.message?.from?.first_name || "";
  const calLink = getCalLink();
  const reply =
    "Merhaba" +
    (name ? ` ${name}` : "") +
    ", mesajiniz icin tesekkurler.\n" +
    "Uygunsa kisa bir gorusme icin randevu alabilirsiniz: " +
    calLink +
    "\n" +
    "Lutfen ihtiyacinizi 2-3 cumle ile ozetler misiniz?";

  const telegram = await sendTelegramToChat(chatId, reply);
  return Response.json({ ok: true, telegram });
}
