function consolidateConversionIndicators() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const masterSheet = ss.getSheetByName('Master Conversion Indicators') || ss.insertSheet('Master Conversion Indicators');
  masterSheet.clear();
  masterSheet.appendRow(['Week Start', 'District', 'Ward', 'Area', 'Alias Used', 'Missionaries Assigned', 'NP', 'LMP', 'SAC', 'BD', 'BC', 'NMS']);


  ss.getSheets().forEach(sheet => {
    const name = sheet.getName();
    if (['Master Conversion Indicators', 'Area Mapping', 'unmapped areas.txt'].includes(name)) return;

    const block = detectDataBlock(sheet);
    if (!block) return;
    const { startRow, endRow, columnMap } = block;

    const data = sheet.getDataRange().getValues();

    for (let i = startRow; i < endRow; i++) {
      const row = data[i];
      const area = row[columnMap['AREA']]?.toString().trim();
      const aliasUsed = area; // preserve the raw value before mapping

      if (!area) continue;

      const mapping = lookupMappedArea(area, ss.getSheetByName('Area Mapping'));
if (!mapping) {
  Logger.log(`❌ No mapping found for "${area}" in "${name}"`);
  continue;
}

const district = mapping.district;
const ward = mapping.ward;
const canonicalArea = mapping.area;

      const missionaries = columnMap['MISSIONARIES'] !== undefined ? row[columnMap['MISSIONARIES']]?.toString().trim() : '';
      const np = columnMap['NP'] !== undefined ? row[columnMap['NP']]?.toString().trim() : '';
      const lmp = columnMap['LMP'] !== undefined ? row[columnMap['LMP']]?.toString().trim() : '';
      const sac = columnMap['SAC'] !== undefined ? row[columnMap['SAC']]?.toString().trim() : '';
      const bd = columnMap['BD'] !== undefined ? row[columnMap['BD']]?.toString().trim() : '';
      const bc = columnMap['BC'] !== undefined ? row[columnMap['BC']]?.toString().trim() : '';
      const nms = columnMap['NMS'] !== undefined ? row[columnMap['NMS']]?.toString().trim() : '';
      const weekStart = extractStartDate(name);
      masterSheet.appendRow([weekStart, district, ward, canonicalArea, aliasUsed, missionaries, np, lmp, sac, bd, bc, nms]);
    }
  });

  Logger.log('✅ Master Conversion Indicators sheet populated.');
}
