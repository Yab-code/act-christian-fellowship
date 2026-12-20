import "server-only";

// The bot only has one job: open the prayer Mini App. Telegram sends every
// message to /api/telegram (the webhook); the reply carries a button that
// launches the app. The "Pray" menu button next to the message box does the
// same (set once by telegram/setup-bot.mjs).

type Update = {
  message?: { chat: { id: number; type: string }; text?: string; from?: { first_name?: string } };
};

export function miniAppUrl(): string {
  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/+$/, "");
  return `${site}/tg/pray`;
}

async function callTelegram(method: string, body: object): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.error("TELEGRAM_BOT_TOKEN is not set");
    return;
  }
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) console.error(`telegram ${method} failed:`, res.status, await res.text().catch(() => ""));
}

export async function handleUpdate(update: Update): Promise<void> {
  const message = update.message;
  // Private chats only: in a group the bot stays quiet.
  if (!message || message.chat.type !== "private") return;

  const name = message.from?.first_name?.trim();
  const text = message.text?.trim() ?? "";
  const greeting = text.startsWith("/start") ? `Hi${name ? ` ${name}` : ""}, welcome to ACT Christian Fellowship.\n\n` : "";

  await callTelegram("sendMessage", {
    chat_id: message.chat.id,
    text:
      `${greeting}Is something on your heart? Send it to our prayer team and we will pray with you. ` +
      `You can add your name or stay anonymous.\n\nTap the button below to write your request.`,
    reply_markup: {
      inline_keyboard: [[{ text: "🙏 Send a prayer request", web_app: { url: miniAppUrl() } }]],
    },
  });
}
