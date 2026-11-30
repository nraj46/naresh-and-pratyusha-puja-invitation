// Puja RSVP — automatic emails (Google Apps Script)
// Bound to the RSVP response spreadsheet (Extensions -> Apps Script in the Sheet).
// Triggers: onRsvpSubmit (on form submit) sends the confirmation email;
// sendReminders fires once on Dec 5, 2026, 10:00 AM CST.
// Duplicate protection: PropertiesService 'ack_' / 'rem_' keys.
// This file is the backup copy — the live script runs in Google Apps Script.

var HOST_REPLY_TO = 'Gollaprathyusha2016@gmail.com';
var SENDER_NAME = 'Naresh & Pratyusha Chinthalacheruvu';
var EVENT_LINE = 'Sri Satyanarayana Vratham & Rudrabhishekam';
var WHEN_WHERE = 'Sunday, December 6, 2026 at 6:30 PM\n116 Greenthread Dr, Liberty Hill, TX 78642';
var SITE = 'https://naresh-pratyusha-puja.vercel.app/';
var MAPS = 'https://www.google.com/maps/search/?api=1&query=116+Greenthread+Dr,+Liberty+Hill,+TX+78642';

function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function emailShell(titleLine, innerHtml) {
  return '<div style="margin:0;padding:24px 12px;background:#f7ead2;font-family:Georgia,serif;">' +
    '<table align="center" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fffaf0;border:1px solid #d4af37;border-radius:16px;overflow:hidden;">' +
    '<tr><td align="center" style="background:#7b1e1e;padding:28px 20px 22px;">' +
    '<div style="font-size:34px;color:#f3d27a;line-height:1;">&#x0950;</div>' +
    '<div style="color:#f3d27a;font-size:15px;margin-top:8px;">&#x0C13;&#x0C02; &#x0C28;&#x0C2E;&#x0C03; &#x0C36;&#x0C3F;&#x0C35;&#x0C3E;&#x0C2F;</div>' +
    '<div style="color:#ffffff;font-size:25px;font-weight:bold;margin-top:12px;">Sri Satyanarayana Vratham<br>&amp; Rudrabhishekam</div>' +
    '<div style="color:#f3d27a;font-size:17px;margin-top:8px;">Naresh &amp; Pratyusha Chinthalacheruvu</div>' +
    '<div style="color:#ffffff;font-size:15px;margin-top:6px;">' + titleLine + '</div>' +
    '</td></tr>' +
    '<tr><td style="padding:26px 30px 8px;color:#3a2a1a;font-size:16px;line-height:1.55;">' + innerHtml + '</td></tr>' +
    '<tr><td align="center" style="padding:14px 20px 26px;color:#7b1e1e;font-size:15px;">We cannot wait to welcome you!<br><b>With blessings,</b><br><b>Naresh &amp; Pratyusha Chinthalacheruvu</b> &#x1F64F;</td></tr>' +
    '</table></div>';
}

function detailsHtml() {
  return '<div style="background:#fdf3dd;border:1px solid #e5c877;border-radius:12px;padding:16px 18px;margin:18px 0;">' +
    '<div style="font-size:18px;color:#7b1e1e;font-weight:bold;margin-bottom:8px;">Puja Details</div>' +
    '&#x1F6D5; <b>Rudrabhishekam</b> — Sunday, December 6, 2026, 6:30 PM<br>' +
    '&#x1F4D6; <b>Satyanarayana Vratham &amp; Katha</b> follows<br>' +
    '&#x1F35A; <b>Dinner Prasadam</b> follows the Katha<br><br>' +
    '&#x1F4CD; <b>116 Greenthread Dr, Liberty Hill, TX 78642</b>' +
    '</div>' +
    '<p style="text-align:center;margin:20px 0 4px;">' +
    '<a href="' + MAPS + '" style="background:#b8860b;color:#ffffff;text-decoration:none;padding:11px 22px;border-radius:24px;font-size:14px;">Open in Google Maps</a>' +
    '</p>';
}

function sendConfirmation(email, name, attending, guests, kids) {
  var total = (parseInt(guests, 10) || 0) + (parseInt(kids, 10) || 0);
  var inner = '<p style="margin:0 0 6px;">Namaste <b>' + esc(name) + '</b>,</p>' +
    '<p style="margin:0;">Thank you for your RSVP! &#x1F64F; We are so happy to have you join us for this auspicious occasion.</p>' +
    '<div style="background:#fdf3dd;border:1px solid #e5c877;border-radius:12px;padding:16px 18px;margin:18px 0;">' +
    '<div style="font-size:18px;color:#7b1e1e;font-weight:bold;margin-bottom:8px;">Your RSVP</div>' +
    '<b>Attending:</b> ' + esc(attending) + '<br>' +
    '<b>Guests (adults):</b> ' + esc(guests) + '<br>' +
    '<b>Kids:</b> ' + esc(kids) + '<br>' +
    '<b>Total:</b> ' + total +
    '</div>' + detailsHtml();
  var text = 'Namaste ' + name + ',\n\nThank you for submitting your RSVP. We have received it.\n\n' +
    'Your response: Attending - ' + attending + ' | Guests (adults): ' + guests + ' | Kids: ' + kids + ' | Total: ' + total + '\n\n' +
    EVENT_LINE + '\n' + WHEN_WHERE + '\nFollowed by Dinner Prasadam\n\nInvitation: ' + SITE + '\n\n' +
    'Looking forward to meeting you.\n\n- Naresh & Pratyusha Chinthalacheruvu';
  MailApp.sendEmail({ to: email, replyTo: HOST_REPLY_TO, name: SENDER_NAME, subject: 'RSVP Confirmation - ' + EVENT_LINE + ' (Dec 6)', body: text, htmlBody: emailShell('RSVP Confirmation', inner) });
}

function onRsvpSubmit(e) {
  var v = e.namedValues;
  var email = (v['Email'] || [''])[0];
  if (!email || email.indexOf('@') < 0) return;
  var name = (v['First Name'] || ['Guest'])[0];
  var attending = (v['Attending'] || [''])[0];
  var guests = (v['Guests (adults)'] || ['0'])[0];
  var kids = (v['Kids'] || ['0'])[0];
  var props = PropertiesService.getScriptProperties();
  var key = 'ack_' + email + '|' + attending + '|' + guests + '|' + kids;
  if (props.getProperty(key)) return;
  props.setProperty(key, '1');
  sendConfirmation(email, name, attending, guests, kids);
}

// One-time catch-up: send confirmations to everyone already in the sheet
// who has not received one yet (same duplicate protection).
function sendConfirmationsToList() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var iFirst = headers.indexOf('First Name');
  var iEmail = headers.indexOf('Email');
  var iAtt = headers.indexOf('Attending');
  var iGuests = headers.indexOf('Guests (adults)');
  var iKids = headers.indexOf('Kids');
  var props = PropertiesService.getScriptProperties();
  var sentCount = 0;
  for (var r = 1; r < data.length; r++) {
    var email = String(data[r][iEmail] || '');
    if (!email || email.indexOf('@') < 0 || email === 'test@example.com') continue;
    var name = String(data[r][iFirst] || 'Guest');
    var attending = String(data[r][iAtt] || '');
    var guests = String(data[r][iGuests] == null || data[r][iGuests] === '' ? '0' : data[r][iGuests]);
    var kids = String(data[r][iKids] == null || data[r][iKids] === '' ? '0' : data[r][iKids]);
    var key = 'ack_' + email + '|' + attending + '|' + guests + '|' + kids;
    if (props.getProperty(key)) continue;
    props.setProperty(key, '1');
    sendConfirmation(email, name, attending, guests, kids);
    sentCount++;
  }
  Logger.log('Confirmations sent: ' + sentCount);
}

function sendReminders() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('reminders_done_2026')) return;
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var iEmail = headers.indexOf('Email');
  var iName = headers.indexOf('First Name');
  var iAtt = headers.indexOf('Attending');
  for (var r = 1; r < data.length; r++) {
    var email = String(data[r][iEmail] || '');
    var att = String(data[r][iAtt] || '');
    if (!email || email.indexOf('@') < 0 || email === 'test@example.com') continue;
    if (att !== 'Yes' && att !== 'Maybe') continue;
    if (props.getProperty('rem_' + email)) continue;
    var name = String(data[r][iName] || 'Guest');
    var inner = '<p style="margin:0 0 6px;">Namaste <b>' + esc(name) + '</b>,</p>' +
      '<p style="margin:0;">A friendly reminder — the puja is <b>tomorrow</b>! We look forward to your presence and blessings.</p>' +
      detailsHtml();
    var text = 'Namaste ' + name + ',\n\nA friendly reminder - the puja is tomorrow!\n\n' +
      EVENT_LINE + '\n' + WHEN_WHERE + '\nFollowed by Dinner Prasadam\n\nInvitation & directions: ' + SITE + '\n\n' +
      'Looking forward to meeting you.\n\n- Naresh & Pratyusha Chinthalacheruvu';
    MailApp.sendEmail({ to: email, replyTo: HOST_REPLY_TO, name: SENDER_NAME, subject: 'Reminder: Puja Tomorrow - Dec 6, 6:30 PM', body: text, htmlBody: emailShell('Reminder — Puja Tomorrow', inner) });
    props.setProperty('rem_' + email, '1');
  }
  props.setProperty('reminders_done_2026', '1');
}

function installTriggers() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('onRsvpSubmit').forSpreadsheet(ss).onFormSubmit().create();
  ScriptApp.newTrigger('sendReminders').timeBased().at(new Date('2026-12-05T16:00:00Z')).create();
}
