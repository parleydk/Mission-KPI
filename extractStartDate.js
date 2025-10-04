function extractStartDate(tabName) {
  const monthMap = {
    JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
    JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11
  };

  // Match formats like "Feb 24–March 2 2025" or "Feb 10-16 2025"
  const crossMonth = tabName.match(/([A-Za-z]+)\s+(\d{1,2})\s*[-–]\s*([A-Za-z]+)?\s*(\d{1,2})\s+(\d{4})/);
  if (!crossMonth) return tabName;

  const [_, month1Str, dayStart, month2Str, dayEnd, year] = crossMonth;
  const month1 = monthMap[month1Str.toUpperCase().slice(0, 3)];
  if (month1 === undefined) return tabName;

  let date = new Date(year, month1, parseInt(dayStart));

  // Adjust to Monday
  const dayOfWeek = date.getDay();
  const offset = (dayOfWeek === 0) ? -6 : 1 - dayOfWeek;
  date.setDate(date.getDate() + offset);

  return Utilities.formatDate(date, Session.getScriptTimeZone(), 'yyyy-MM-dd');
}
