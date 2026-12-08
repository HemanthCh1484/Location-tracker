// The website reads this Google Sheet directly (it must be shared as "Anyone with the link can view").
window.SHEET_CONFIG = {
  sheetId: '1mlKxfDEOobqNwMvbBpZ_K2ivqUzC9CzQvXsAOsahNMY',
  sheetName: 'data',
  hideColumns: ['Surveyor Mobile', 'Device ID'],   // never downloaded or shown

  // Optional, more private alternative: an Apps Script Web app (see Code.gs). If set, it is used instead.
  apiUrl: '',
  accessKey: ''
};
