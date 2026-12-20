# ACT Christian Fellowship website

The fellowship's public site. Students register to join (`/join`) and send
prayer requests (`/pray`, with a name or anonymously), on the website or in
Telegram through a prayer bot. Articles are "coming soon". English only, one
light colour scheme (the logo's orange and navy).

**No database is needed right now.** Registrations and prayer requests go
straight into two Google Sheets, through small Apps Scripts attached to them.
Runs free on **Vercel Hobby** + **Google Sheets** + **Telegram**. There is no
captcha: a hidden honeypot field and a per-network (or per-Telegram-account)
hourly limit stop simple bots.

**Member accounts are switched off.** Log in, sign up, password reset, My
account, writing articles, the admin area and the prayer-team inbox all return
404, and their server actions refuse to run. That code (and the Supabase
schema it uses, in `supabase/`) is kept: set `ACCOUNTS_ENABLED` in
`lib/features.ts` to `true` and set up Supabase to bring it back.

## Project layout

```
app/
  (site)/         the website: home, about, contact, join, pray, articles
                  (coming soon) and the switched-off account pages; its
                  layout adds the splash, header and footer
  tg/pray/        the Telegram Mini App page (no site header or footer)
  api/telegram/   the Telegram bot's webhook
  actions/        server actions (join, prayer, and the switched-off ones)
components/       Navbar, Footer, PrayerPage, forms/*
google-sheets/    Apps Scripts to paste into the two spreadsheets
telegram/         the prayer bot and Mini App (see telegram/README.md)
lib/
  sheets.ts       sends rows to the Google Sheets
  prayer.ts       prayer form checks, shared by website and Telegram
  join.ts         registration form values and validation
  features.ts     ACCOUNTS_ENABLED switch
  content-keys.ts site text: keys + defaults
  i18n/           UI strings (English; old Amharic strings kept unused)
  monday.ts       the Monday cycle: next gathering, Nth Monday programme
supabase/         SQL for when accounts come back
```

## Setup

### 1. Registrations go to Google Sheets

The `/join` form adds one row per person to the **New Joiners** tab of a
spreadsheet. Start from a blank spreadsheet (or an existing one: other tabs
are never touched).

1. Open the spreadsheet → **Extensions → Apps Script**. Delete what is in
   `Code.gs` and paste in all of `google-sheets/new-joiners.gs`. Save.
2. In the function list at the top choose **setup** and press **Run**. Allow
   the permissions (choose your account → Advanced → Go to project → Allow).
   This builds two tabs:
   - **New Joiners**: Registered, Full name, Year, Studies, Teams, Phone,
     Telegram, Email, a **Contacted** tick box (the row turns green once
     ticked) and **Notes** for the coordinators.
   - **Overview**: total, last 7 days, not contacted yet, and counts by year
     and by team. It updates by itself.

   Running **setup** again only tidies formatting; it never deletes rows.
   The spreadsheet also gets an **ACT Fellowship** menu that runs it.
3. **Project Settings** (gear icon) → **Script properties** → add property
   `SHARED_SECRET` with the same value as `SHEETS_WEBHOOK_SECRET`.
4. **Deploy → New deployment** → type **Web app**. Execute as: **Me**.
   Who has access: **Anyone**. Deploy, and copy the **Web app URL** (it ends
   in `/exec`) into `SHEETS_WEBHOOK_URL`.

"Anyone" only means the URL can be called without a Google login; the
script refuses every request that does not carry the secret, and the
spreadsheet itself stays private. If you change the script later, use
**Deploy → Manage deployments → Edit → New version** so the URL stays the same.

### 2. Prayer requests go to Google Sheets

Same steps, in a **second, separate spreadsheet** that only the prayer team
can open (requests are personal), with `google-sheets/prayer-requests.gs`:

- **Prayer Requests** tab: Received, From (Website / Telegram), Name
  ("Anonymous" when not given), Request, a **Prayed for** tick box and Notes.
- **Overview** tab: total, last 7 days, not prayed for yet, website vs
  Telegram, anonymous.

Its secret and URL go in `PRAYER_SHEET_WEBHOOK_SECRET` and
`PRAYER_SHEET_WEBHOOK_URL`.

### 3. Telegram prayer bot (optional)

See `telegram/README.md`: create the bot with @BotFather, set
`TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET` and `NEXT_PUBLIC_SITE_URL`,
then run `node --env-file=.env.local telegram/setup-bot.mjs` once the site is
deployed.

### 4. Environment variables

Copy `.env.example` to `.env.local` and fill it in. Add the same variables in
Vercel → Project → Settings → Environment Variables. The Supabase variables
are only needed when accounts are switched back on.

### 5. Run and deploy

```bash
npm install
npm run dev
```

Import the repo in Vercel, set the environment variables and deploy.

## Bringing accounts back later

1. Create a free Supabase project and run `supabase/01_schema.sql` in its SQL
   Editor (on an old database, `00_drop_old_schema.sql` first; if it still has
   events, `03_drop_events.sql` once).
2. Authentication → URL Configuration: set **Site URL** to your Vercel URL and
   add `http://localhost:3000/**` and `https://<your-site>.vercel.app/**` to
   **Redirect URLs**. In Email Templates, point **Confirm signup** to
   `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/account`
   and **Reset password** to
   `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery`.
   Supabase's own mailer sends only a few emails an hour; a free Resend
   account fixes that (Authentication → SMTP Settings).
3. Set the Supabase variables, set `ACCOUNTS_ENABLED = true`, and restore the
   articles list page and the daily keep-alive cron (`/api/cron/keep-alive`
   in `vercel.json`, with `CRON_SECRET`) from git history.
4. Sign up, then make yourself admin with `supabase/02_make_first_admin.sql`.

Roles then: visitors read articles and send prayer requests; `member` also
writes articles for review; `prayer_team` reads requests in the inbox;
`admin` approves articles and manages site text and roles. Access is enforced
by Postgres row-level security in `supabase/01_schema.sql`.

## Free-tier limits to keep in mind

- Apps Script web apps allow about 20,000 calls a day on a free Google
  account: far more than a fellowship needs.
- Vercel Hobby is for non-commercial use, which a fellowship site is.
- A custom domain is the only optional cost (about $10/year).
