function lookupMappedArea(rawArea, mapSheet) {
  const mapData = mapSheet.getDataRange().getValues().slice(1); // skip header
  const cleaned = rawArea.toLowerCase().trim();

  for (const row of mapData) {
    const [district, ward, area, synonyms] = row.map(cell => cell?.toString().trim());
    const allSynonyms = [area, ...(synonyms?.split(',') || [])].map(s => s.toLowerCase().trim());
    if (allSynonyms.includes(cleaned)) {
      return { district, ward, area };
    }
  }

  return null;
}
