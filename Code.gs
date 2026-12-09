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

const SHEET_NAME = 'Data';  // the tab that holds the samples (capital letters don't matter)
const HEADER_ROW = 1;       // row number that holds the column names
const SPREADSHEET_ID = '1ekKXEf34NlZQeQz1Op6bKwGPttWoZsVmoJN0l4553vA';  // sheet ID or full sheet link
// Columns never sent to the website (exact header names). Add more if needed.
const HIDE_COLUMNS = ['Surveyor Mobile', 'Device ID', 'Respondent Name', 'Respondent Mobile Number'];
// Set the real key ONLY in the Apps Script editor, never in this GitHub file (the repo is public).
const ACCESS_KEY = 'PASTE-YOUR-KEY-IN-APPS-SCRIPT-ONLY';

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
  const m = String(SPREADSHEET_ID).match(/\/d\/([a-zA-Z0-9_-]+)/);   // accepts the ID or the full sheet link
  const id = m ? m[1] : String(SPREADSHEET_ID).trim();
  const ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActive();
  const want = String(SHEET_NAME).trim().toLowerCase();   // tab name match ignores capital letters
  const sh = want ? ss.getSheets().filter(function (s) { return s.getName().trim().toLowerCase() === want; })[0] : ss.getSheets()[0];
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
  const allHeaders = sh.getRange(HEADER_ROW, 1, 1, lastCol).getDisplayValues()[0];
  const hide = HIDE_COLUMNS.map(function (h) { return String(h).trim().toLowerCase(); });
  const keep = [];
  allHeaders.forEach(function (h, j) { if (hide.indexOf(String(h).trim().toLowerCase()) < 0) keep.push(j); });
  const headers = keep.map(function (j) { return allHeaders[j]; });
  const start = Math.max(HEADER_ROW + 1, Number(fromRow) || 0);
  let rows = [];
  if (lastRow >= start) {
    const rng = sh.getRange(start, 1, lastRow - start + 1, lastCol);
    const vals = rng.getValues(), disp = rng.getDisplayValues();
    rows = vals.map(function (r, i) {
      return keep.map(function (j) {
        const v = r[j];
        return (v instanceof Date) ? Utilities.formatDate(v, tz, "yyyy-MM-dd'T'HH:mm:ss") : disp[i][j];
      });
    });
  }
  return { headers: headers, rows: rows, firstRow: start, lastRow: lastRow, serverTime: new Date().toISOString() };
}
