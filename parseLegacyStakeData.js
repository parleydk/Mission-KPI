function parseLegacyStakeData(rawLegacyRows) {
  const legacyByWeek = {};
  rawLegacyRows.forEach(row => {
    const weekStart = new Date(row[0]);
    const weekKey = Utilities.formatDate(weekStart, Session.getScriptTimeZone(), 'yyyy-MM-dd');
    legacyByWeek[weekKey] = {
      'Week Start': weekKey,
      'NP': Number(row[2]) || 0,
      'LMP': Number(row[3]) || 0,
      'SAC': Number(row[4]) || 0,
      'BD': Number(row[5]) || 0,
      'BC': Number(row[6]) || 0,
      'NMS': Number(row[7]) || 0,
      'Source Type': 'Legacy Stake Total'
    };
  });
  return legacyByWeek;
}
