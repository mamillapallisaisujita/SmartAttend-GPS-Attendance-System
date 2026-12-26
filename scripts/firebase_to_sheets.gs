
function importAttendanceToSheet() {
  const projectId = "smartattend-staraviation";

  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("Daily Attendance");

  if (!sheet) {
    throw new Error("Daily Attendance sheet not found.");
  }

  sheet.getRange("N1").setValue("Firebase Record ID");

  const lastRow = sheet.getLastRow();
  const existingRows = new Map();

  if (lastRow >= 2) {
    const ids = sheet.getRange(2, 14, lastRow - 1, 1)
      .getValues()
      .flat();

    ids.forEach((id, index) => {
      if (id) existingRows.set(String(id), index + 2);
    });
  }

  // Add or remove employee IDs as required.
  const allowedEmployeeIds = ["EMP001", "EMP002", "EMP003"];

  let pageToken = "";
  let imported = 0;
  let updated = 0;
  let skipped = 0;

  do {
    let url =
      `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/attendance?pageSize=100`;

    if (pageToken) {
      url += "&pageToken=" + encodeURIComponent(pageToken);
    }

    const response = UrlFetchApp.fetch(url, {
      method: "get",
      headers: {
        Authorization: "Bearer " + ScriptApp.getOAuthToken()
      },
      muteHttpExceptions: true
    });

    if (response.getResponseCode() !== 200) {
      throw new Error("Firebase error: " + response.getContentText());
    }

    const data = JSON.parse(response.getContentText());

    (data.documents || []).forEach(doc => {
      const recordId = doc.name.split("/").pop();
      const fields = doc.fields || {};

      const employeeId = fields.employeeId?.stringValue || "";
      const employeeName = fields.employeeName?.stringValue || "";

      if (!allowedEmployeeIds.includes(employeeId) || !employeeName) {
        skipped++;
        return;
      }

      const checkIn = fields.checkInTime?.timestampValue;

      if (!checkIn) {
        skipped++;
        return;
      }

      const checkOut = fields.checkOutTime?.timestampValue;
      const checkInDate = new Date(checkIn);

      const checkInGPS = fields.checkInLocation?.geoPointValue;
      const checkOutGPS = fields.checkOutLocation?.geoPointValue;

      const row = [
        checkInDate,
        employeeId,
        employeeName,
        checkInDate,
        checkOut ? new Date(checkOut) : "",
        "", "", "", "", "", "",
        checkInGPS
          ? `${checkInGPS.latitude}, ${checkInGPS.longitude}`
          : "",
        checkOutGPS
          ? `${checkOutGPS.latitude}, ${checkOutGPS.longitude}`
          : "",
        recordId
      ];

      let r;

      if (existingRows.has(recordId)) {
        r = existingRows.get(recordId);
        updated++;
      } else {
        r = sheet.getLastRow() + 1;
        existingRows.set(recordId, r);
        imported++;
      }

      sheet.getRange(r, 1, 1, 14).setValues([row]);

      sheet.getRange(r, 6, 1, 6).setFormulas([[
        `=IF(OR(A${r}="",D${r}="",E${r}=""),"",MOD(E${r}-D${r},1)*24)`,
        `=IF(A${r}="","",TIME(10,0,0))`,
        `=IF(A${r}="","",IF(WEEKDAY(A${r},2)<=5,TIME(18,0,0),IF(WEEKDAY(A${r},2)=6,TIME(17,0,0),TIME(16,0,0))))`,
        `=IF(OR(A${r}="",D${r}=""),"",MAX(0,(MOD(D${r},1)-G${r})*1440))`,
        `=IF(OR(A${r}="",E${r}=""),"",MAX(0,(H${r}-MOD(E${r},1))*1440))`,
        `=IF(OR(A${r}="",E${r}=""),"",MAX(0,(MOD(E${r},1)-H${r})*24))`
      ]]);

      sheet.getRange(r, 1).setNumberFormat("dd-MM-yyyy");
      sheet.getRange(r, 4, 1, 2).setNumberFormat("h:mm:ss am/pm");
      sheet.getRange(r, 6).setNumberFormat("0.00");
      sheet.getRange(r, 7, 1, 2).setNumberFormat("h:mm am/pm");
      sheet.getRange(r, 9, 1, 2).setNumberFormat("0.00");
      sheet.getRange(r, 11).setNumberFormat("0.00");
    });

    pageToken = data.nextPageToken || "";
  } while (pageToken);

  Logger.log("New attendance records imported: " + imported);
  Logger.log("Existing attendance records updated: " + updated);
  Logger.log("Records skipped: " + skipped);
}
