function buildUnifiedStakeTrend(legacyRows, areaRows) {
  const legacyByWeek = parseLegacyStakeData(legacyRows);
  const areaByWeek = aggregateStakeFromAreas(areaRows);
  const combined = combineStakeSources(legacyByWeek, areaByWeek);

  combined.forEach(row => {
    addWeekAndMonth(row);
  });

  return combined;
}
