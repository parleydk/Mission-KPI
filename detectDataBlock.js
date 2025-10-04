function detectDataBlock(sheet) {
  const data = sheet.getDataRange().getValues();
  let markerRow = -1;
  let headerRow = -1;
  let endRow = data.length;
  const columnMap = {};

  // Phase 1: Find "Key Indicators for Conversion"
  for (let i = 0; i < data.length; i++) {
    if (!data[i]) continue;
    const rowText = data[i].join(' ').toLowerCase();
    if (rowText.includes('key indicators for conversion')) {
      markerRow = i;
      break;
    }
  }

  if (markerRow === -1) {
    Logger.log(`⚠️ No block marker found in "${sheet.getName()}".`);
    return null;
  }

  // Phase 2: Find header row after marker
  for (let i = markerRow + 1; i < data.length; i++) {
    const row = data[i];
    const normalized = row.map(cell =>
      cell?.toString().replace(/\s+/g, ' ').trim().toUpperCase()
    );

    const hasArea = normalized.some(cell => cell.includes('AREA'));
    const hasDistrict = normalized.some(cell => cell.includes('DISTRICT'));
    const hasMissionaries = normalized.some(cell => cell.includes('MISSIONARIES'));

    if (hasArea && hasDistrict && hasMissionaries) {
      headerRow = i;
      break;
    }
  }

  if (headerRow === -1 || headerRow + 1 >= data.length) {
    Logger.log(`⚠️ No valid header row found in "${sheet.getName()}".`);
    return null;
  }

  // Phase 3: Find end of block
  for (let i = headerRow + 1; i < data.length; i++) {
    if (!data[i]) continue;
    const rowText = data[i].join(' ').toLowerCase();
    if (rowText.includes('average') || rowText.includes('total') || rowText.includes('high mark')) {
      endRow = i;
      break;
    }
  }

  // Phase 4: Build column map from header row
  const headerLabels = data[headerRow].map(cell =>
    cell?.toString().replace(/\s+/g, ' ').trim().toUpperCase()
  );

  Logger.log(`🧠 Header row in "${sheet.getName()}": ${JSON.stringify(headerLabels)}`);

  headerLabels.forEach((label, index) => {
    if (label.includes('AREA')) columnMap['AREA'] = index;
    if (label.includes('DISTRICT')) columnMap['DISTRICT'] = index;
    if (label.includes('WARD')) columnMap['WARD'] = index;
    if (label.includes('MISSIONARIES')) columnMap['MISSIONARIES'] = index;
    if (label === 'NP') columnMap['NP'] = index;
    if (label === 'LMP') columnMap['LMP'] = index;
    if (label === 'SAC') columnMap['SAC'] = index;
    if (label === 'BD') columnMap['BD'] = index;
    if (label === 'BC') columnMap['BC'] = index;
    if (label === 'NMS') columnMap['NMS'] = index;
  });

  if (columnMap['AREA'] === undefined) {
    Logger.log(`⚠️ AREA column not found in "${sheet.getName()}".`);
    return null;
  }

  Logger.log(`🔍 Data block in "${sheet.getName()}" from row ${headerRow + 1} to ${endRow}, columns: ${JSON.stringify(columnMap)}`);
  return { startRow: headerRow + 1, endRow, columnMap };
}
