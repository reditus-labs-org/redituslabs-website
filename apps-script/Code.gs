const SHEET_NAME = 'Inquiries';
const HEADERS = ['Timestamp', 'Name', 'Email', 'Project Details'];
const RECIPIENT_EMAIL = 'redituslabs@gmail.com';
const MAX_NAME_LENGTH = 200;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function sanitizeCell(value) {
  const str = String(value == null ? '' : value).replace(/\r\n/g, '\n').trim();
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function stripHeaderBreaks(value) {
  return String(value == null ? '' : value).replace(/[\r\n]+/g, ' ').trim();
}

function parsePayload(e) {
  if (e && e.postData && typeof e.postData.contents === 'string' && e.postData.contents.trim()) {
    try {
      const parsed = JSON.parse(e.postData.contents);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    } catch (err) {
      // Fall through to form parameters
    }
  }
  return (e && e.parameter) ? e.parameter : {};
}

function getTargetSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getSheets()[0];
    if (sheet && sheet.getName() === 'Sheet1') {
      sheet.setName(SHEET_NAME);
    } else if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function sendNotificationEmail(name, email, message, timestamp) {
  const safeSubjectName = stripHeaderBreaks(name).slice(0, 80);
  const safeReplyTo = stripHeaderBreaks(email);
  const subject = 'New Project Inquiry — ' + safeSubjectName;
  const body = [
    'You received a new project inquiry from the Reditus Labs website.',
    '',
    'Submitted: ' + timestamp,
    'Name: ' + name,
    'Email: ' + email,
    '',
    'Project Details:',
    message,
  ].join('\n');

  MailApp.sendEmail({
    to: RECIPIENT_EMAIL,
    replyTo: safeReplyTo,
    subject: subject,
    body: body,
  });
}

function doGet() {
  return jsonResponse({ ok: true, status: 'ready' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = parsePayload(e);
    if (String(data.website || '').trim()) {
      return jsonResponse({ ok: true });
    }
    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim();
    const message = String(data.message || '').trim();

    if (!name || !email || !message) {
      return jsonResponse({ ok: false, error: 'All fields are required.' });
    }
    if (name.length > MAX_NAME_LENGTH || email.length > MAX_EMAIL_LENGTH || message.length > MAX_MESSAGE_LENGTH) {
      return jsonResponse({ ok: false, error: 'Input exceeds allowed length.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: 'Invalid email address.' });
    }

    const sheet = getTargetSheet();
    const rowIndex = sheet.getLastRow() + 1;
    const tz = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone() || 'Asia/Kolkata';
    const timestamp = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');

    const rowRange = sheet.getRange(rowIndex, 1, 1, 4);
    rowRange.setNumberFormat('@');
    rowRange.setValues([[
      timestamp,
      sanitizeCell(name),
      sanitizeCell(email),
      sanitizeCell(message),
    ]]);
    rowRange.setWrap(true);
    rowRange.setVerticalAlignment('top');

    sendNotificationEmail(name, email, message, timestamp);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: 'Unable to save inquiry.' });
  } finally {
    try {
      lock.releaseLock();
    } catch (releaseErr) {
      // Ignore if lock was never acquired
    }
  }
}
