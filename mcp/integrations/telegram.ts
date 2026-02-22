export async function sendTelegramToChat(chatId: string | number, text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return { ok: false, error: "telegram_not_configured" };
  }

  const res = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    }
  );

  if (!res.ok) return { ok: false, error: "telegram_send_failed" };
  return { ok: true, error: null };
}

export async function sendTelegramMessage(text: string) {
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!chatId) {
    return { ok: false, error: "telegram_not_configured" };
  }

  return sendTelegramToChat(chatId, text);
}
