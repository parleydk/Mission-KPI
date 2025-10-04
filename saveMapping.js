function saveMapping(mapping) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Area Mapping');
  sheet.appendRow([
    mapping.district,
    mapping.ward,
    mapping.area,
    mapping.synonyms
  ]);
  Logger.log(`✅ Saved mapping: ${JSON.stringify(mapping)}`);
}
