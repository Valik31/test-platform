// Google Apps Script: приймає результати тесту й дописує рядок у Google Таблицю.
// Вставте цей код у Розширення → Apps Script тієї таблиці, куди збирати результати.

const SHEET_NAME = "Результати";

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(["Дата й час", "Прізвище та ім'я", "Клас", "Балів", "З", "Оцінка (12)", "Секунд", "Помилки (№ питань)", "Виходів із тесту", "Секунд поза тестом", "Режим"]);
  }
  const d = JSON.parse(e.postData.contents);
  sh.appendRow([
    new Date(d.finishedAt), d.name, d.cls, d.score, d.total,
    d.grade12, d.seconds, d.wrong, d.violations || 0, d.awaySecs || 0, d.mode === "all" ? "усі питання" : "20 випадкових"
  ]);
  return ContentService.createTextOutput("ok");
}
