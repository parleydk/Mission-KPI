function addWeekAndMonth(row) {
  const date = new Date(row['Week Start']);
  const tz = Session.getScriptTimeZone();
  row['Week Number'] = Utilities.formatDate(date, tz, 'w'); // ISO week number
  row['Month'] = Utilities.formatDate(date, tz, 'MMMM yyyy'); // e.g., "February 2025"
}
