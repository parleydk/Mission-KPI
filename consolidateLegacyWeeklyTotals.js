function consolidateLegacyWeeklyTotals() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const master = ss.getSheetByName('Legacy Weekly Totals') || ss.insertSheet('Legacy Weekly Totals');
  master.clear();
  master.appendRow(['Week Beginning', 'Stake Total', 'NP', 'LMP', 'SAC', 'BD', 'BC', 'NMS']);

  const sheets = ss.getSheets();
  sheets.forEach(sheet => {
    const name = sheet.getName();
    if (name === 'Legacy Weekly Totals') return;

    const data = sheet.getDataRange().getValues();
    let startRow = -1;
    let endRow = -1;
    const endMarkers = [
      'ward/branch statistics current week',
      'new members / on date investigators'
    ];

    // Find start and end of the metrics block
    for (let i = 0; i < data.length; i++) {
  const row = data[i].map(cell => cell?.toString().trim().toLowerCase());
  if (startRow === -1 && row.includes('key indicators')) {
    startRow = i + 1;
    Logger.log(`📍 Start of metrics block in "${name}" at row ${startRow}`);
  }
  if (endMarkers.some(marker => row.includes(marker))) {
    endRow = i;
    Logger.log(`📍 End of metrics block in "${name}" at row ${endRow}`);
    break;
  }
}

    if (startRow === -1 || endRow === -1 || endRow <= startRow) {
      Logger.log(`⚠️ Could not find valid metrics block in "${name}"`);
      return;
    }

    const weekStartDates = inferWeekStartDates(name);
    const metrics = {
      NP: [], LMP: [], SAC: [], BD: [], BC: [], NMS: []
    };

    const fuzzyMap = {
      NP: ['new people'],
      LMP: ['members present', 'lesson with member', 'members participating'],
      SAC: ['sacrament attendance'],
      BD: ['baptismal date set'],
      BC: ['baptized and confirmed'],
      NMS: ['recent converts', 'new member']
    };

    const excludeLabels = ['topics of discussion', 'youth', 'assignment', 'statistics', 'total lessons', 'non-member %', 'member %'];

    for (let i = startRow; i < endRow; i++) {
      const row = data[i];
      if (!row || row.length < 10) continue;

      for (let col = 0; col < row.length; col++) {
        const rawLabel = row[col]?.toString().trim().toLowerCase().replace(/\s+/g, ' ');
        if (!rawLabel || excludeLabels.some(e => rawLabel.includes(e))) continue;

        for (const [code, phrases] of Object.entries(fuzzyMap)) {
          if (phrases.some(p => rawLabel.includes(p))) {
            const values = row.slice(col + 1, col + 6).map(v => v ?? '');
            metrics[code] = values;
            Logger.log(`✅ Matched ${code} at row ${i}, col ${col} → "${rawLabel}" → ${JSON.stringify(values)}`);
          }
        }
      }
    }

    // Pivot into one row per week
    for (let w = 0; w < weekStartDates.length; w++) {
      const row = [
        weekStartDates[w],
        'Stake Total',
        metrics.NP[w] ?? '',
        metrics.LMP[w] ?? '',
        metrics.SAC[w] ?? '',
        metrics.BD[w] ?? '',
        metrics.BC[w] ?? '',
        metrics.NMS[w] ?? ''
      ];
      master.appendRow(row);
    }
  });

  Logger.log('Legacy weekly totals consolidation complete.');
}

// 🧠 Infer week start dates (Mondays) from tab name like "April 2023"
function inferWeekStartDates(sheetName) {
  const match = sheetName.match(/([A-Za-z]+)\s+(\d{4})/);
  if (!match) return [];

  const monthStr = match[1].toLowerCase();
  const year = parseInt(match[2], 10);

  const monthMap = {
    jan: 0, january: 0,
    feb: 1, february: 1,
    mar: 2, march: 2,
    apr: 3, april: 3,
    may: 4,
    jun: 5, june: 5,
    jul: 6, july: 6,
    aug: 7, august: 7,
    sep: 8, sept: 8, september: 8,
    oct: 9, october: 9,
    nov: 10, november: 10,
    dec: 11, december: 11
  };

  const month = monthMap[monthStr];
  if (month === undefined) return [];

  const weeks = [];
  let date = new Date(year, month, 1);

  // Find all Sundays in the month
  while (date.getMonth() === month) {
    if (date.getDay() === 0) {
      const monday = new Date(date);
      monday.setDate(date.getDate() - 6);
      weeks.push(monday);
    }
    date.setDate(date.getDate() + 1);
  }

  return weeks;
}
