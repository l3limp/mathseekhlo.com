const SPREADSHEET_ID = "1bjSfv72xufAKZkokPSy3c36o9nMwzjFNVkzG-rRK4ro";

const REQUIRED_HEADERS = [
  "Date",
  "Parent Name",
  "Phone",
  "Child Class",
  "City",
  "Language",
  "Maths Challenge",
  "Source",
  "Status",
  "Follow up date",
  "Notes",
];

function doGet() {
  return jsonResponse_({
    ok: true,
    message: "Lead capture endpoint is live.",
  });
}

function doPost(e) {
  try {
    const payload = parsePayload_(e);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
    const headerRow = getHeaderRow_(sheet);
    const row = headerRow.map((header) => payload[header] || "");

    sheet.appendRow(row);

    return jsonResponse_({
      ok: true,
      message: "Lead added successfully.",
    });
  } catch (error) {
    return jsonResponse_({
      ok: false,
      message: error.message || "Unknown error",
    });
  }
}

function parsePayload_(e) {
  const contents = e && e.postData && e.postData.contents ? e.postData.contents : "";
  const parsed = contents ? JSON.parse(contents) : e.parameter;

  REQUIRED_HEADERS.forEach(function (header) {
    if (!(header in parsed)) {
      parsed[header] = "";
    }
  });

  return parsed;
}

function getHeaderRow_(sheet) {
  const lastColumn = Math.max(sheet.getLastColumn(), REQUIRED_HEADERS.length);
  const values = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  const normalized = values.slice(0, REQUIRED_HEADERS.length).map(function (value) {
    return String(value || "").trim();
  });

  const matchesRequiredHeaders = REQUIRED_HEADERS.every(function (header, index) {
    return normalized[index] === header;
  });

  if (!matchesRequiredHeaders) {
    throw new Error("Sheet header row does not match the expected lead columns.");
  }

  return normalized;
}

function jsonResponse_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
