function debugLegacyBlock() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheets = ss.getSheets();

  sheets.forEach(sheet => {
    const name = sheet.getName();
    const data = sheet.getDataRange().getValues();
    let startRow = -1;

    // Find the legacy block start
    for (let i = 0; i < data.length; i++) {
      const row = data[i].map(cell => cell?.toString().trim().toLowerCase());
      if (row.includes('baptized and confirmed')) {
        startRow = i;
        Logger.log(`✅ Legacy block found in "${name}" at row ${i}`);
        break;
      }
    }

    if (startRow === -1) {
      Logger.log(`❌ No legacy block found in "${name}"`);
      return;
    }

    Logger.log(`🔍 Dumping rows from "${name}" starting at row ${startRow}`);

    for (let i = startRow; i < startRow + 20 && i < data.length; i++) {
      const row = data[i];
      const cells = row.map((cell, idx) => `[${idx}]: "${cell}"`).join(', ');
      Logger.log(`Row ${i}: ${cells}`);
    }
  });

  Logger.log('🧪 Debug complete.');
}
