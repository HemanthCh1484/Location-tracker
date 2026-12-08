/**
 * Survey Sample Map – Google Apps Script backend
 *
 * Works two ways:
 *  A) As a data link for the website hosted on GitHub Pages (the page POSTs here and gets JSON back).
 *  B) As a website on its own: open the Web app URL and the map (file "Index") is served directly.
 *
 * SETUP
 * 1. Open your Google Sheet → Extensions → Apps Script.
 * 2. Paste this file into Code.gs. (For option B also add an HTML file named "Index" with index.html's contents.)
 * 3. Set SHEET_NAME and ACCESS_KEY below.
 * 4. Deploy → New deployment → Web app → Execute as: Me → Who has access: Anyone → Deploy.
 * 5. Copy the Web app URL (ends in /exec) and paste it, with the ACCESS_KEY, into the website's "Connect sheet" box
 *    (or into config.js in the GitHub repo).
 */

const SHEET_NAME = 'Data';      // e.g. 'Form Responses 1'. Leave '' to use the first tab.
const HEADER_ROW = 1;       // row number that holds the column names
const SPREADSHEET_ID = 'https://docs.google.com/spreadsheets/d/1mlKxfDEOobqNwMvbBpZ_K2ivqUzC9CzQvXsAOsahNMY/edit?gid=0#gid=0';  // leave '' when this script is opened from the sheet itself
const ACCESS_KEY = 'dHRFam8rgP5Mw2WINJdi3ipO';  // the website must send this same key to read the data. Use a long random value.

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Survey Sample Map')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Data link used by the GitHub Pages website. Body: {"key":"...","from":2} */
function doPost(e) {
  let out;
  try {
    const p = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!ACCESS_KEY || p.key !== ACCESS_KEY) throw new Error('Wrong or missing access key.');
    out = getData(p.from);
  } catch (err) {
    out = { error: String(err && err.message ? err.message : err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function getSheet_() {
  const ss = SPREADSHEET_ID ? SpreadsheetApp.openById(SPREADSHEET_ID) : SpreadsheetApp.getActive();
  const sh = SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
  if (!sh) throw new Error('Tab "' + SHEET_NAME + '" not found in the spreadsheet.');
  return { ss: ss, sh: sh };
}

/**
 * Returns the header row and every data row from `fromRow` to the last row.
 * Date/time cells are sent as 'yyyy-MM-ddTHH:mm:ss' (sheet time zone); everything else as shown in the sheet.
 */
function getData(fromRow) {
  const o = getSheet_(), sh = o.sh;
  const tz = o.ss.getSpreadsheetTimeZone();
  const lastRow = sh.getLastRow(), lastCol = Math.max(1, sh.getLastColumn());
  const headers = sh.getRange(HEADER_ROW, 1, 1, lastCol).getDisplayValues()[0];
  const start = Math.max(HEADER_ROW + 1, Number(fromRow) || 0);
  let rows = [];
  if (lastRow >= start) {
    const rng = sh.getRange(start, 1, lastRow - start + 1, lastCol);
    const vals = rng.getValues(), disp = rng.getDisplayValues();
    rows = vals.map(function (r, i) {
      return r.map(function (v, j) {
        return (v instanceof Date) ? Utilities.formatDate(v, tz, "yyyy-MM-dd'T'HH:mm:ss") : disp[i][j];
      });
    });
  }
  return { headers: headers, rows: rows, firstRow: start, lastRow: lastRow, serverTime: new Date().toISOString() };
}
