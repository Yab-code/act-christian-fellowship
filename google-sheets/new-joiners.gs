/**
 * @OnlyCurrentDoc  (asks Google for access to this one spreadsheet only)
 *
 * ACT Christian Fellowship: the "New Joiners" spreadsheet.
 *
 * Paste this whole file into the spreadsheet's Extensions > Apps Script and
 * save. Then:
 *   1. Run `setup` once (pick it in the function list at the top, press Run,
 *      allow the permissions). It builds the "New Joiners" and "Overview" tabs.
 *      Safe to run again: it only fixes formatting, never deletes rows.
 *   2. Deploy it as a web app so the website can add rows (README.md,
 *      "Registrations go to Google Sheets").
 *
 * Every registration on the website's /join page becomes one new row at the
 * bottom of "New Joiners". Coordinators tick "Contacted" once they have
 * reached out, and can write anything in "Notes".
 */

const SHEET_NAME = "New Joiners";
const OVERVIEW_NAME = "Overview";

// Logo colours
const NAVY = "#141b2e";
const ORANGE = "#f06a2a";
const PAPER = "#fff8f1";
const ORANGE_TINT = "#fde7dc";
const DONE_TINT = "#e4efe3";

const COLUMNS = [
  { title: "Registered", width: 140 },
  { title: "Full name", width: 200 },
  { title: "Year", width: 120 },
  { title: "Studies", width: 180 },
  { title: "Teams", width: 220 },
  { title: "Phone", width: 130 },
  { title: "Telegram", width: 150 },
  { title: "Email", width: 220 },
  { title: "Contacted", width: 90 },
  { title: "Notes", width: 280 },
];
const COL = { contacted: 9 };

/** Adds an "ACT Fellowship" menu to the spreadsheet, so setup can be run from there too. */
function onOpen() {
  SpreadsheetApp.getUi().createMenu("ACT Fellowship").addItem("Set up / tidy the sheet", "setup").addToUi();
}

/** Builds (or tidies) both tabs. Never deletes data. */
function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  book.setSpreadsheetTimeZone("Africa/Addis_Ababa");
  const sheet = buildJoiners(book);
  buildOverview(book);
  book.setActiveSheet(sheet);
}

function buildJoiners(book) {
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    // A brand-new spreadsheet has one empty tab ("Sheet1"): use it rather than leave it lying around.
    const sheets = book.getSheets();
    const blank = sheets.length === 1 && sheets[0].getLastRow() === 0 ? sheets[0] : null;
    sheet = blank ? blank.setName(SHEET_NAME) : book.insertSheet(SHEET_NAME, 0);
  }
  const n = COLUMNS.length;

  // Exactly the columns we use.
  if (sheet.getMaxColumns() > n) sheet.deleteColumns(n + 1, sheet.getMaxColumns() - n);
  if (sheet.getMaxColumns() < n) sheet.insertColumnsAfter(sheet.getMaxColumns(), n - sheet.getMaxColumns());

  // Heading row
  const head = sheet.getRange(1, 1, 1, n);
  head
    .setValues([COLUMNS.map((c) => c.title)])
    .setBackground(NAVY)
    .setFontColor("#ffffff")
    .setFontWeight("bold")
    .setFontSize(11)
    .setVerticalAlignment("middle")
    .setBorder(null, null, true, null, null, null, ORANGE, SpreadsheetApp.BorderStyle.SOLID_THICK);
  sheet.setRowHeight(1, 38);
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(2);
  COLUMNS.forEach((c, i) => sheet.setColumnWidth(i + 1, c.width));

  // Body
  if (sheet.getMaxRows() < 200) sheet.insertRowsAfter(sheet.getMaxRows(), 200 - sheet.getMaxRows());
  const rows = sheet.getMaxRows() - 1;
  const body = sheet.getRange(2, 1, rows, n);
  body.setVerticalAlignment("middle").setFontSize(10).setWrap(true);
  sheet.getRange(2, 1, rows, 1).setNumberFormat("yyyy-mm-dd hh:mm");
  sheet.getRange(2, 2, rows, 7).setNumberFormat("@"); // text: phone numbers keep their leading 0
  sheet.getRange(2, COL.contacted, rows, 1).setHorizontalAlignment("center");

  // Alternate row colours, and a row turns green once "Contacted" is ticked.
  sheet.getBandings().forEach((b) => b.remove());
  sheet
    .getRange(1, 1, sheet.getMaxRows(), n)
    .applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, true, false)
    .setHeaderRowColor(NAVY)
    .setFirstRowColor("#ffffff")
    .setSecondRowColor(PAPER);
  const done = SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied("=$I2=TRUE")
    .setBackground(DONE_TINT)
    .setRanges([body])
    .build();
  sheet.setConditionalFormatRules([done]);

  // A filter on the headings, for sorting by year, team and so on.
  if (!sheet.getFilter()) sheet.getRange(1, 1, sheet.getMaxRows(), n).createFilter();
  sheet.setTabColor(ORANGE);
  return sheet;
}

function buildOverview(book) {
  let sheet = book.getSheetByName(OVERVIEW_NAME);
  if (!sheet) sheet = book.insertSheet(OVERVIEW_NAME);
  sheet.clear();
  sheet.getBandings().forEach((b) => b.remove());

  const J = "'" + SHEET_NAME + "'!";
  const rows = [
    ["ACT Christian Fellowship · New joiners", ""],
    ["Registrations from the website's Join page. This tab updates by itself.", ""],
    ["", ""],
    ["At a glance", ""],
    ["Registered in total", `=COUNTA(${J}B2:B)`],
    ["In the last 7 days", `=COUNTIF(${J}A2:A,">="&(NOW()-7))`],
    ["Not contacted yet", `=COUNTA(${J}B2:B)-COUNTIF(${J}I2:I,TRUE)`],
    ["", ""],
    ["By year", ""],
    ["1st year", `=COUNTIF(${J}C2:C,"1st year")`],
    ["2nd year", `=COUNTIF(${J}C2:C,"2nd year")`],
    ["3rd year", `=COUNTIF(${J}C2:C,"3rd year")`],
    ["4th year", `=COUNTIF(${J}C2:C,"4th year")`],
    ["5th year or later", `=COUNTIF(${J}C2:C,"5th year or later")`],
    ["", ""],
    ["Teams they are interested in", ""],
    ["Worship", `=COUNTIF(${J}E2:E,"*Worship*")`],
    ["Word of God", `=COUNTIF(${J}E2:E,"*Word of God*")`],
    ["Music", `=COUNTIF(${J}E2:E,"*Music*")`],
    ["Prayer", `=COUNTIF(${J}E2:E,"*Prayer*")`],
    ["Media", `=COUNTIF(${J}E2:E,"*Media*")`],
    ["Not sure yet", `=COUNTIF(${J}E2:E,"*Not sure yet*")`],
  ];
  sheet.getRange(1, 1, rows.length, 2).setValues(rows);

  sheet.setColumnWidth(1, 300);
  sheet.setColumnWidth(2, 110);
  if (sheet.getMaxColumns() > 2) sheet.deleteColumns(3, sheet.getMaxColumns() - 2);
  sheet.setHiddenGridlines(true);
  sheet.getRange(1, 1, rows.length, 2).setFontSize(11).setVerticalAlignment("middle");
  sheet.getRange(1, 1).setFontSize(18).setFontWeight("bold").setFontColor(NAVY);
  sheet.getRange(2, 1).setFontColor("#565d70").setFontStyle("italic");
  sheet.setRowHeight(1, 40);
  sheet.getRange(1, 1, 2, 2).setBackground(PAPER);

  // Section headings, and the numbers beside them
  [4, 9, 16].forEach((r) => {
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

/** The website sends each registration here. */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Only the website knows this secret (Project Settings > Script properties).
    const secret = PropertiesService.getScriptProperties().getProperty("SHARED_SECRET");
    if (!secret || data.secret !== secret) return reply({ ok: false, error: "unauthorised" });

    // Phone and Telegram were already checked by the website (digits / @name only).
    const text = [
      asText(data.fullName),
      asText(data.year),
      asText(data.studies),
      asText(data.teams),
      clip(data.phone),
      clip(data.telegram),
      asText(data.email),
    ];

    const lock = LockService.getScriptLock();
    lock.waitLock(20000); // two people registering at the same moment get separate rows
    try {
      const book = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = book.getSheetByName(SHEET_NAME) || (setup(), book.getSheetByName(SHEET_NAME));
      const row = sheet.getLastRow() + 1;
      if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 200);

      sheet.getRange(row, 1).setNumberFormat("yyyy-mm-dd hh:mm").setValue(new Date());
      sheet.getRange(row, 2, 1, text.length).setNumberFormat("@").setValues([text]);
      sheet.getRange(row, COL.contacted).insertCheckboxes();
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "failed" });
  }
}

function clip(value) {
  return value == null ? "" : String(value).slice(0, 300);
}

/** Free text a person typed: a value starting with = + - @ must never run as a formula. */
function asText(value) {
  const s = clip(value);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
