function createAreaMappingSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheetName = 'Area Mapping';
  let sheet = ss.getSheetByName(sheetName);

  if (sheet) {
    sheet.clear();
  } else {
    sheet = ss.insertSheet(sheetName);
  }

  const headers = ['District', 'Ward', 'Area', 'Synonyms'];
  sheet.appendRow(headers);

  const rows = [
    ['Jacksonville', 'Jacksonville 1', 'Jacksonville 1', 'J1, JV1'],
    ['Jacksonville', 'Jacksonville 2', 'Jacksonville 2', 'J2A, J2B, JV2'],
    ['Jacksonville', 'Jacksonville 3', 'Jacksonville 3', 'J3, J3 City, J3/YSA, CL(YSA)'],
    ['Jacksonville', 'Jacksonville YSA', 'Jacksonville YSA', 'J2A YSA'],
    ['Jacksonville', 'Jacksonville A, YSA, J3 City', 'Jacksonville A, YSA, J3 City', 'J2A YSA (J3), J2A YSA (J3 City)'],
    ['Jacksonville', 'Jacksonville Spanish', 'Jacksonville 2 A, Jacksonville Spanish', 'J2A Spanish, Spanish (J2A)'],
    ['Jacksonville', 'Jacksonville Spanish', 'Jacksonville 2 B, Jacksonville Spanish', 'J2B Spanish, Spanish (J2B)'],
    ['Jacksonville', 'Jacksonville Spanish', 'Jacksonville 3, Jacksonville Spanish', 'J3 Spanish, Spanish (J3)'],
    ['New Bern', 'New Bern Spanish', 'New Bern Spanish', 'Spanish (New Bern)'],
    ['Jacksonville', 'Jacksonville Spanish', 'Jacksonville 2, Havelock Spanish', 'Havelock Spanish (JV2)'],
    ['New Bern', 'New Bern', 'New Bern A', 'New Bern A'],
    ['New Bern', 'New Bern', 'New Bern B', 'New Bern B'],
    ['New Bern', 'Havelock Ward', 'Havelock Ward', 'Havelock, Havelock Ward'],
    ['New Bern', 'Morehead City', 'Morehead City', 'Morehead, Morehead Ward, Morehead City'],
    ['New Bern', 'Harkers Island', 'Harkers Island', 'Harkers, Harkers Ward, Harkers Island']
  ];

  sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  Logger.log('✅ Area Mapping sheet created and populated.');
}
