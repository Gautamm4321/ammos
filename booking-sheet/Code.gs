/*
 * Ammos booking receiver.
 * Saves every booking as a row (newest on top), emails the restaurant, and emails the guest a thank-you.
 * Run styleSheet() once from the editor to give the Bookings tab its look.
 */
const NOTIFY_EMAIL = "info@ammosny.com";   // restaurant inbox
const SHEET_NAME = "Bookings";
const HEADERS = ["Received", "Reference", "Name", "Email", "Phone", "Date", "Day", "Time", "Party", "Special requests"];

// Ammos palette (matches the website)
const INK = "#15171a";
const CREAM = "#f7f5f0";
const GOLD = "#b08d57";
const BODY_FONT = "Lato";
const HEAD_FONT = "Playfair Display";
const WIDTHS = [140, 150, 170, 240, 140, 220, 100, 90, 70, 320];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      styleSheet();
    }

    const [y, m, day] = String(d.date).split("-").map(Number);
    const weekday = new Date(Date.UTC(y, m - 1, day)).toLocaleDateString("en-US", { timeZone: "UTC", weekday: "long" });
    const received = Utilities.formatDate(new Date(), "America/New_York", "yyyy-MM-dd HH:mm");

    // Newest booking goes right under the header row, in the data-row style.
    sheet.insertRowAfter(1);
    const row = sheet.getRange(2, 1, 1, HEADERS.length);
    row.clearFormat();
    styleDataRows(sheet, 2, 1);
    row.setValues([[received, d.ref, d.name, d.email, "'" + d.phone, d.dateLong, weekday, d.timeLabel, d.seats, d.notes || ""]]);

    const details =
      "Reference: " + d.ref + "\n" +
      "Name: " + d.name + "\n" +
      "Email: " + d.email + "\n" +
      "Phone: " + d.phone + "\n" +
      "Date: " + d.dateLong + "\n" +
      "Time: " + d.timeLabel + "\n" +
      "Party: " + d.seats + "\n" +
      "Special requests: " + (d.notes || "-");

    // 1) Restaurant alert
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "New reservation - " + d.name + " - " + d.dateLong + " " + d.timeLabel,
      body: "A new table request came in from the website.\n\n" + details,
      replyTo: d.email,
    });

    // 2) Guest thank-you
    MailApp.sendEmail({
      to: d.email,
      subject: "Thank you for your reservation request at Ammos",
      body:
        "Dear " + d.name + ",\n\n" +
        "Thank you for booking with us. We have received your request and will confirm it shortly.\n\n" +
        details + "\n\n" +
        "Ammos Estiatorio\n52 Vanderbilt Avenue, New York, NY 10017\n212.922.9999",
      name: "Ammos Estiatorio",
      replyTo: NOTIFY_EMAIL,
    });

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

/* Run once from the editor: pick "styleSheet" next to Run, then press Run. Safe to run again. */
function styleSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error('No tab named "' + SHEET_NAME + '" yet. Make one booking first.');

  const cols = HEADERS.length;
  const maxRows = sheet.getMaxRows();
  const lastRow = Math.max(sheet.getLastRow(), 1);

  sheet.setHiddenGridlines(true);
  sheet.setFrozenRows(1);

  // Clean slate for the table area
  sheet.getBandings().forEach(function (b) { b.remove(); });
  sheet.getRange(1, 1, maxRows, cols).clearFormat();

  // Header: dark ink bar, cream serif text, gold underline
  sheet.getRange(1, 1, 1, cols)
    .setValues([HEADERS])
    .setBackground(INK)
    .setFontColor(CREAM)
    .setFontFamily(HEAD_FONT)
    .setFontSize(11)
    .setFontWeight("bold")
    .setVerticalAlignment("middle")
    .setHorizontalAlignment("left")
    .setBorder(null, null, true, null, null, null, GOLD, SpreadsheetApp.BorderStyle.SOLID_THICK);
  sheet.setRowHeight(1, 42);

  // Data rows
  if (lastRow > 1) styleDataRows(sheet, 2, lastRow - 1);

  // Alternating white / cream rows across the table (new rows pick it up)
  const banding = sheet.getRange(1, 1, maxRows, cols)
    .applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, true, false);
  banding.setHeaderRowColor(INK)
    .setFirstRowColor("#ffffff")
    .setSecondRowColor(CREAM);

  // Column widths
  WIDTHS.forEach(function (w, i) { sheet.setColumnWidth(i + 1, w); });

  // Filter buttons on the header so staff can sort / search
  if (!sheet.getFilter()) sheet.getRange(1, 1, Math.max(lastRow, 2), cols).createFilter();

  ss.setActiveSheet(sheet);
}

/* Body style for a block of booking rows. */
function styleDataRows(sheet, startRow, numRows) {
  const cols = HEADERS.length;
  sheet.getRange(startRow, 1, numRows, cols)
    .setFontFamily(BODY_FONT)
    .setFontSize(10)
    .setFontColor(INK)
    .setFontWeight("normal")
    .setVerticalAlignment("middle")
    .setHorizontalAlignment("left")
    .setBorder(null, null, true, null, null, true, "#e3dfd5", SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange(startRow, 1, numRows, 1).setFontColor("#71757a");                                 // Received (muted)
  sheet.getRange(startRow, 2, numRows, 1).setFontColor("#8d6f42").setFontWeight("bold");          // Reference (gold)
  sheet.getRange(startRow, 3, numRows, 1).setFontWeight("bold");                                   // Name
  sheet.getRange(startRow, 5, numRows, 1).setNumberFormat("@");                                    // Phone as text
  sheet.getRange(startRow, 7, numRows, 3).setHorizontalAlignment("center");                        // Day, Time, Party
  sheet.getRange(startRow, 10, numRows, 1).setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);      // Special requests
  sheet.setRowHeights(startRow, numRows, 34);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
