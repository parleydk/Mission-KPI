function getUnmappedAreas() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const logSheet = ss.getSheetByName('unmapped areas.txt');
  const mapSheet = ss.getSheetByName('Area Mapping');
  if (!logSheet || !mapSheet) return [];

  const logText = logSheet.getDataRange().getValues().flat().join('\n');
  const rawAreas = [...new Set(
    [...logText.matchAll(/Unmapped area: "(.*?)"/g)].map(m => m[1].trim())
  )];

  const mappedSynonyms = new Set(
    mapSheet.getDataRange().getValues().slice(1)
      .flatMap(row => row[3]?.split(',').map(s => s.trim().toLowerCase()) || [])
  );

  return rawAreas.filter(area => !mappedSynonyms.has(area.toLowerCase()));
}
