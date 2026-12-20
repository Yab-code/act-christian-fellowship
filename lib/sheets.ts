import "server-only";

// Sends rows to Google Sheets through small Apps Script web apps (the scripts
// are in google-sheets/). Nothing is stored in a database.
//   /join registrations     -> SHEETS_WEBHOOK_URL / SHEETS_WEBHOOK_SECRET
//   prayer requests (web and Telegram) -> PRAYER_SHEET_WEBHOOK_URL / PRAYER_SHEET_WEBHOOK_SECRET

async function postToSheet(name: string, url: string | undefined, secret: string | undefined, row: object): Promise<boolean> {
  if (!url || !secret) {
    console.error(`${name}: sheet URL or secret is not set; nothing saved`);
    return false;
  }
  try {
    // Apps Script answers a POST with a redirect to the result; fetch follows it.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...row, secret }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (data?.ok === true) return true;
    console.error(`${name}: sheet append failed:`, res.status, data?.error ?? "no JSON reply");
    return false;
  } catch (err) {
    console.error(`${name}: sheet append failed:`, err);
    return false;
  }
}

export type JoinerRow = {
  fullName: string;
  year: string;
  studies: string;
  teams: string;
  phone: string;
  telegram: string;
  email: string;
};

/** Adds a /join registration to the "New Joiners" sheet. */
export function appendJoiner(row: JoinerRow): Promise<boolean> {
  return postToSheet("registration", process.env.SHEETS_WEBHOOK_URL, process.env.SHEETS_WEBHOOK_SECRET, row);
}

export type PrayerRow = {
  /** "Website" or "Telegram". */
  source: string;
  /** Empty for anonymous requests. */
  name: string;
  request: string;
};

/** Adds a prayer request to the private "Prayer Requests" sheet. */
export function appendPrayer(row: PrayerRow): Promise<boolean> {
  return postToSheet(
    "prayer request",
    process.env.PRAYER_SHEET_WEBHOOK_URL,
    process.env.PRAYER_SHEET_WEBHOOK_SECRET,
    row
  );
}
