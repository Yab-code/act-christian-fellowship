// One-time setup for the ACT Christian Fellowship prayer bot.
// Run after the site is deployed (Telegram needs a public https address):
//
//   node --env-file=.env.local telegram/setup-bot.mjs
//
// Needs TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET and NEXT_PUBLIC_SITE_URL.
// Safe to run again whenever the site address or texts change.

const token = process.env.TELEGRAM_BOT_TOKEN;
const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/+$/, "");

if (!token || !secret) {
  console.error("Set TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET in .env.local first.");
  process.exit(1);
}
if (!site.startsWith("https://")) {
  console.error("NEXT_PUBLIC_SITE_URL must be the deployed https address, e.g. https://act-fellowship.vercel.app");
  process.exit(1);
}

async function call(method, body = {}) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(`${method}: ${data.description}`);
  return data.result;
}

const appUrl = `${site}/tg/pray`;

const me = await call("getMe");
console.log(`Bot: @${me.username}`);

await call("setWebhook", {
  url: `${site}/api/telegram`,
  secret_token: secret,
  allowed_updates: ["message"],
  drop_pending_updates: true,
});
console.log(`Webhook  -> ${site}/api/telegram`);

await call("setChatMenuButton", { menu_button: { type: "web_app", text: "Pray", web_app: { url: appUrl } } });
console.log(`Menu button "Pray" -> ${appUrl}`);

await call("setMyCommands", {
  commands: [
    { command: "start", description: "Send a prayer request" },
    { command: "pray", description: "Send a prayer request" },
  ],
});
// Same texts as in BotFather (Edit About / Edit Description), so running this
// script again does not change them.
await call("setMyShortDescription", { short_description: "Send a prayer request to the ACT Christian Fellowship prayer team, anonymously if you like. Never published." });
await call("setMyDescription", { description: "Whatever you're carrying, you don't have to carry it alone.\n\nSend a prayer request to the ACT Christian Fellowship prayer team, with your name or anonymously. Requests are read only by the prayer team and are never published.\n\nTap Start, then \"Send a prayer request\".\n\nWe meet every Monday, 4:30 PM (10:30 Ethiopian time), at 5 Kilo Mekane Eyesus Church." });
console.log("Commands and descriptions set.");
console.log(`\nDone. Open https://t.me/${me.username} and press Start, or tap the "Pray" button.`);
