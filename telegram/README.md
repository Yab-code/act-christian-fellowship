# Telegram prayer bot (Mini App)

A Telegram bot whose only job is to open a **Mini App**: the website's prayer
request page, running inside Telegram. Same form, same look, and requests land
in the same Google Sheet as the website's, marked "Telegram" in the From column.

People open it three ways: the **Pray** button next to the message box, the
button the bot sends when they press **Start** (or type anything), and, if you
turn it on in BotFather, the **Open** button on the bot's profile.

## What is where

| File | What it does |
|---|---|
| `bot.ts` | Replies to messages with a button that opens the Mini App |
| `init-data.ts` | Checks Telegram's signature on the data a Mini App opens with |
| `actions.ts` | Receives the Mini App's form, checks the signature, saves the request |
| `PrayerMiniApp.tsx` | The form inside Telegram (colours Telegram's top bar, vibrates on send) |
| `setup-bot.mjs` | One-time setup: webhook, menu button, commands, descriptions |
| `../app/api/telegram/route.ts` | The webhook address Telegram calls |
| `../app/tg/pray/page.tsx` | The Mini App page (no site header or footer) |

The Mini App only accepts requests carrying Telegram's signature, so the form
cannot be used outside Telegram; opened in a normal browser it points to the
website's form instead. Anonymous requests store no name; the sheet never gets
anyone's Telegram username or ID.

## Setup (once)

The site must be deployed first: Telegram only opens https addresses.

1. **Create the bot.** In Telegram, message **@BotFather** → `/newbot` → give it
   a name (e.g. *ACT Fellowship Prayer*) and a username ending in `bot`. Copy
   the token it gives you.
2. **Settings.** Put these in `.env.local` and in Vercel (Project → Settings →
   Environment Variables), then redeploy:
   - `TELEGRAM_BOT_TOKEN`: the token from BotFather
   - `TELEGRAM_WEBHOOK_SECRET`: any long random string (letters, numbers, `_`, `-`)
   - `NEXT_PUBLIC_SITE_URL`: the deployed address, e.g. `https://act-fellowship.vercel.app`
   - the prayer sheet settings (`PRAYER_SHEET_WEBHOOK_URL`,
     `PRAYER_SHEET_WEBHOOK_SECRET`; see the main README)
3. **Connect the bot to the site:**
   ```bash
   node --env-file=.env.local telegram/setup-bot.mjs
   ```
4. **Optional, recommended:** BotFather → `/mybots` → your bot → **Bot Settings →
   Configure Mini App → Enable Mini App**, URL `https://<your-site>/tg/pray`.
   This adds an **Open** button on the bot's profile and in the chat list.
   You can also set the bot's picture there (**Edit Bot → Edit Botpic**) using
   `public/images/logo-bg-07.png`.

Then open your bot in Telegram and press **Start**.

## Trying it

Telegram cannot open `localhost`. To test before deploying, deploy a Vercel
preview, or run a tunnel such as `cloudflared tunnel --url http://localhost:3000`
and use its https address as `NEXT_PUBLIC_SITE_URL` (run `setup-bot.mjs` again
after switching back to the real address).
