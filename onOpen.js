function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Mapping Tools')
    .addItem('Open Area Mapper', 'showAreaMapperSidebar')
    .addItem('Consolidate KPIs', 'consolidateConversionIndicators')
    .addToUi();
}
