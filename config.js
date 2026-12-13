// The website reads this Google Sheet directly (it must be shared as "Anyone with the link can view").
// All rows of the tab are read, even if a filter is switched on in the sheet.
window.SHEET_CONFIG = {
  sheetId: '1ekKXEf34NlZQeQz1Op6bKwGPttWoZsVmoJN0l4553vA',
  sheetName: 'Data',
  // Google Maps API key (restricted to https://hemanthch1484.github.io/*). Leave '' to use the free OpenStreetMap/Esri maps.
  googleMapsKey: '',
  // AI chat (Google Gemini). encKey = the Gemini API key encrypted with the chat password (made by Claude; never put the plain key here).
  gemini: {model: 'gemini-flash-latest', encKey: ''},
  hideColumns: ['Surveyor Mobile', 'Device ID', 'Respondent Name', 'Respondent Mobile Number'],   // never shown on the site

  // Optional, more private alternative: an Apps Script Web app (see Code.gs). If set, it is used instead.
  apiUrl: '',
  accessKey: ''
};
