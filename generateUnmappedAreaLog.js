function generateUnmappedAreaLog() {
  const DEBUG = true;

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const mapSheet = ss.getSheetByName('Area Mapping');
  const logSheetName = 'unmapped areas.txt';
  let logSheet = ss.getSheetByName(logSheetName);

  if (!mapSheet) {
    Logger.log('❌ Area Mapping sheet not found.');
    return;
  }

  if (!logSheet) {
    logSheet = ss.insertSheet(logSheetName);
  } else {
    logSheet.clear();
  }

  const mappedSynonyms = new Set();
  const mappedAreas = new Set();

  mapSheet.getDataRange().getValues().slice(1).forEach(row => {
    if (row[2]) mappedAreas.add(row[2].toString().trim().toLowerCase());
    if (row[3]) {
      row[3].split(',').forEach(s => mappedSynonyms.add(s.trim().toLowerCase()));
    }
  });

  const knownLabels = new Set([...mappedSynonyms, ...mappedAreas]);
  const unmapped = new Set();

  ss.getSheets().forEach(sheet => {
    const name = sheet.getName();
    if (['Master Conversion Indicators', 'Area Mapping', logSheetName].includes(name)) return;

    const block = detectDataBlock(sheet);
    if (!block) return;
    const { startRow, endRow, columnMap } = block;

    const data = sheet.getDataRange().getValues();
    let lastValidArea = null;

    for (let i = startRow; i < endRow; i++) {
      const row = data[i];
      let rawArea = row[columnMap['AREA']]?.toString().trim();
      const cleaned = rawArea?.toLowerCase();

      if (!cleaned && lastValidArea) {
        rawArea = lastValidArea;
      } else if (cleaned) {
        lastValidArea = rawArea;
      }

      if (!rawArea) continue;
      const lower = rawArea.toLowerCase();

      if (DEBUG) Logger.log(`📄 [${name}] Row ${i + 1} → AREA: "${rawArea}"`);

      // const looksLikeName = /^[A-Z][a-z]+ [A-Z][a-z]+$/.test(rawArea) &&
      //   !rawArea.includes('Ward') &&
      //   !rawArea.includes('City') &&
      //   !rawArea.includes('Spanish') &&
      //   !rawArea.includes('A') &&
      //   !rawArea.includes('B') &&
      //   !rawArea.includes('J');

   //   if (looksLikeName) {
   //     if (DEBUG) Logger.log(`👤 Skipping name-like row: "${rawArea}"`);
   //     continue;
   //   }

      const filled = row.filter(cell => cell?.toString().trim()).length;
      if (filled < 3) {
        if (DEBUG) Logger.log(`📉 Skipping sparse row: "${rawArea}"`);
        continue;
      }

      if (knownLabels.has(lower)) {
        if (DEBUG) Logger.log(`✅ Already mapped: "${rawArea}"`);
        continue;
      }

      unmapped.add(rawArea);
    }
  });

  const sorted = [...unmapped].sort();
  sorted.forEach((area, i) => {
    logSheet.getRange(i + 1, 1).setValue(`Unmapped area: "${area}"`);
  });

  Logger.log(`✅ Logged ${sorted.length} unmapped areas to "${logSheetName}".`);
}
