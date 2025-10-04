function combineStakeSources(legacyByWeek, areaByWeek) {
  const allWeeks = new Set([...Object.keys(legacyByWeek), ...Object.keys(areaByWeek)]);
  const combined = [];
  [...allWeeks].sort().forEach(week => {
    if (legacyByWeek[week]) combined.push(legacyByWeek[week]);
    if (areaByWeek[week]) combined.push(areaByWeek[week]);
  });
  return combined;
}
