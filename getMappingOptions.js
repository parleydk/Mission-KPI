function getMappingOptions() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Area Mapping');
  if (!sheet) return { districts: [], wards: [], areas: [] };

  const data = sheet.getDataRange().getValues().slice(1);

  const districts = [...new Set(data.map(row => row[0]).filter(Boolean))];
  const wards = [...new Set(data.map(row => row[1]).filter(Boolean))];
  const areas = [...new Set(data.map(row => row[2]).filter(Boolean))];

  return { districts, wards, areas };
}
