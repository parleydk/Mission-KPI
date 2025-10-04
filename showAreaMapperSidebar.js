function showAreaMapperSidebar() {
  generateUnmappedAreaLog(); // 🔁 Run scan before showing sidebar

  const html = HtmlService.createHtmlOutputFromFile('AreaMapperSidebar')
    .setTitle('Area Mapper');
  SpreadsheetApp.getUi().showSidebar(html);
}
