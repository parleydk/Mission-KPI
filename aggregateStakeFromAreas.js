function aggregateStakeFromAreas(areaRows) {
  const stakeByWeek = {};
  areaRows.forEach(row => {
    const week = row['Week Start'];
    if (!stakeByWeek[week]) {
      stakeByWeek[week] = {
        'Week Start': week,
        'NP': 0, 'LMP': 0, 'SAC': 0, 'BD': 0, 'BC': 0, 'NMS': 0,
        'Source Type': 'Summed Area Total'
      };
    }
    ['NP', 'LMP', 'SAC', 'BD', 'BC', 'NMS'].forEach(metric => {
      stakeByWeek[week][metric] += Number(row[metric]) || 0;
    });
  });
  return stakeByWeek;
}
