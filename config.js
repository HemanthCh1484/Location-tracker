// The website reads this Google Sheet directly (it must be shared as "Anyone with the link can view").
window.SHEET_CONFIG = {
  sheetId: '1ekKXEf34NlZQeQz1Op6bKwGPttWoZsVmoJN0l4553vA',
  sheetName: 'Data',
  hideColumns: ['Surveyor Mobile', 'Device ID', 'Respondent Name', 'Respondent Mobile Number'],   // never downloaded or shown

  // Optional, more private alternative: an Apps Script Web app (see Code.gs). If set, it is used instead.
  apiUrl: '',
  accessKey: ''
};
