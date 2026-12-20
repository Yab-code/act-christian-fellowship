/**
 * @OnlyCurrentDoc  (asks Google for access to this one spreadsheet only)
 *
 * ACT Christian Fellowship: the private "Prayer Requests" spreadsheet.
 * Keep this spreadsheet separate from New Joiners and share it only with the
 * prayer team: requests are personal.
 *
 * Paste this whole file into the spreadsheet's Extensions > Apps Script and
 * save. Then:
 *   1. Run `setup` once (pick it in the function list at the top, press Run,
 *      allow the permissions). It builds the "Prayer Requests" and "Overview"
 *      tabs. Safe to run again: it only fixes formatting, never deletes rows.
 *   2. Deploy it as a web app so the website and the Telegram Mini App can add
 *      rows (README.md, "Prayer requests go to Google Sheets").
 *
 * Every request becomes one new row at the bottom of "Prayer Requests", from
 * the website or from Telegram. The team ticks "Prayed for" and can write
 * anything in "Notes".
 */

const SHEET_NAME = "Prayer Requests";
const OVERVIEW_NAME = "Overview";

// Logo colours
const NAVY = "#141b2e";
const ORANGE = "#f06a2a";
const PAPER = "#fff8f1";
const ORANGE_TINT = "#fde7dc";
const DONE_TINT = "#e4efe3";

const COLUMNS = [
  { title: "Received", width: 140 },
  { title: "From", width: 100 },
  { title: "Name", width: 180 },
  { title: "Request", width: 460 },
  { title: "Prayed for", width: 95 },
  { title: "Notes", width: 260 },
];
const COL = { prayed: 5 };

/** Adds an "ACT Fellowship" menu to the spreadsheet, so setup can be run from there too. */
function onOpen() {
  SpreadsheetApp.getUi().createMenu("ACT Fellowship").addItem("Set up / tidy the sheet", "setup").addToUi();
}

/** Builds (or tidies) both tabs. Never deletes data. */
function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  book.setSpreadsheetTimeZone("Africa/Addis_Ababa");
  const sheet = buildRequests(book);
  buildOverview(book);
  book.setActiveSheet(sheet);
}

function buildRequests(book) {
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    // A brand-new spreadsheet has one empty tab ("Sheet1"): use it rather than leave it lying around.
    const sheets = book.getSheets();
    const blank = sheets.length === 1 && sheets[0].getLastRow() === 0 ? sheets[0] : null;
    sheet = blank ? blank.setName(SHEET_NAME) : book.insertSheet(SHEET_NAME, 0);
  }
  const n = COLUMNS.length;

  if (sheet.getMaxColumns() > n) sheet.deleteColumns(n + 1, sheet.getMaxColumns() - n);
  if (sheet.getMaxColumns() < n) sheet.insertColumnsAfter(sheet.getMaxColumns(), n - sheet.getMaxColumns());

  // Heading row
  sheet
    .getRange(1, 1, 1, n)
    .setValues([COLUMNS.map((c) => c.title)])
    .setBackground(NAVY)
    .setFontColor("#ffffff")
    .setFontWeight("bold")
    .setFontSize(11)
    .setVerticalAlignment("middle")
    .setBorder(null, null, true, null, null, null, ORANGE, SpreadsheetApp.BorderStyle.SOLID_THICK);
  sheet.setRowHeight(1, 38);
  sheet.setFrozenRows(1);
  COLUMNS.forEach((c, i) => sheet.setColumnWidth(i + 1, c.width));

  // Body
  if (sheet.getMaxRows() < 200) sheet.insertRowsAfter(sheet.getMaxRows(), 200 - sheet.getMaxRows());
  const rows = sheet.getMaxRows() - 1;
  const body = sheet.getRange(2, 1, rows, n);
  body.setVerticalAlignment("top").setFontSize(10).setWrap(true);
  sheet.getRange(2, 1, rows, 1).setNumberFormat("yyyy-mm-dd hh:mm");
  sheet.getRange(2, 2, rows, 3).setNumberFormat("@");
  sheet.getRange(2, COL.prayed, rows, 1).setHorizontalAlignment("center");

  // Alternate row colours, and a row turns green once "Prayed for" is ticked.
  sheet.getBandings().forEach((b) => b.remove());
  sheet
    .getRange(1, 1, sheet.getMaxRows(), n)
    .applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, true, false)
    .setHeaderRowColor(NAVY)
    .setFirstRowColor("#ffffff")
    .setSecondRowColor(PAPER);
  const done = SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied("=$E2=TRUE")
    .setBackground(DONE_TINT)
    .setRanges([body])
    .build();
  sheet.setConditionalFormatRules([done]);

  if (!sheet.getFilter()) sheet.getRange(1, 1, sheet.getMaxRows(), n).createFilter();
  sheet.setTabColor(ORANGE);
  return sheet;
}

function buildOverview(book) {
  let sheet = book.getSheetByName(OVERVIEW_NAME);
  if (!sheet) sheet = book.insertSheet(OVERVIEW_NAME);
  sheet.clear();
  sheet.getBandings().forEach((b) => b.remove());

  const P = "'" + SHEET_NAME + "'!";
  const rows = [
    ["ACT Christian Fellowship · Prayer requests", ""],
    ["From the website and the Telegram Mini App. This tab updates by itself.", ""],
    ["", ""],
    ["At a glance", ""],
    ["Requests in total", `=COUNTA(${P}D2:D)`],
    ["In the last 7 days", `=COUNTIF(${P}A2:A,">="&(NOW()-7))`],
    ["Not prayed for yet", `=COUNTA(${P}D2:D)-COUNTIF(${P}E2:E,TRUE)`],
    ["", ""],
    ["Where they came from", ""],
    ["Website", `=COUNTIF(${P}B2:B,"Website")`],
    ["Telegram", `=COUNTIF(${P}B2:B,"Telegram")`],
    ["Anonymous", `=COUNTIF(${P}C2:C,"Anonymous")`],
  ];
  sheet.getRange(1, 1, rows.length, 2).setValues(rows);

  sheet.setColumnWidth(1, 320);
  sheet.setColumnWidth(2, 110);
  if (sheet.getMaxColumns() > 2) sheet.deleteColumns(3, sheet.getMaxColumns() - 2);
  sheet.setHiddenGridlines(true);
  sheet.getRange(1, 1, rows.length, 2).setFontSize(11).setVerticalAlignment("middle");
  sheet.getRange(1, 1).setFontSize(18).setFontWeight("bold").setFontColor(NAVY);
  sheet.getRange(2, 1).setFontColor("#565d70").setFontStyle("italic");
  sheet.setRowHeight(1, 40);
  sheet.getRange(1, 1, 2, 2).setBackground(PAPER);

  [4, 9].forEach((r) => {
    sheet
      .getRange(r, 1, 1, 2)
      .setBackground(NAVY)
      .setFontColor("#ffffff")
      .setFontWeight("bold")
      .setBorder(null, null, true, null, null, null, ORANGE, SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
    sheet.setRowHeight(r, 30);
  });
  sheet.getRange(5, 2, rows.length - 4, 1).setFontWeight("bold").setHorizontalAlignment("center").setNumberFormat("0");
  sheet.getRange(5, 1, 3, 2).setBackground(ORANGE_TINT);
  sheet.getRange(5, 2, 3, 1).setFontSize(14).setFontColor(NAVY);
  sheet.setTabColor(NAVY);
}

/** The website and the Telegram Mini App send each request here. */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Only the website knows this secret (Project Settings > Script properties).
    const secret = PropertiesService.getScriptProperties().getProperty("SHARED_SECRET");
    if (!secret || data.secret !== secret) return reply({ ok: false, error: "unauthorised" });

    const source = data.source === "Telegram" ? "Telegram" : "Website";
    const text = [source, asText(data.name) || "Anonymous", asText(data.request, 2000)];

    const lock = LockService.getScriptLock();
    lock.waitLock(20000); // two requests at the same moment get separate rows
    try {
      const book = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = book.getSheetByName(SHEET_NAME) || (setup(), book.getSheetByName(SHEET_NAME));
      const row = sheet.getLastRow() + 1;
      if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 200);

      sheet.getRange(row, 1).setNumberFormat("yyyy-mm-dd hh:mm").setValue(new Date());
      sheet.getRange(row, 2, 1, text.length).setNumberFormat("@").setValues([text]);
      sheet.getRange(row, COL.prayed).insertCheckboxes();
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "failed" });
  }
}

/** Free text a person typed: a value starting with = + - @ must never run as a formula. */
function asText(value, max) {
  const s = value == null ? "" : String(value).slice(0, max || 300);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
