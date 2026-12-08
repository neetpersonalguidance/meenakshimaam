# Free PDF leads → Google Sheet (setup, 3 minutes, one time)

1. Open https://sheets.new while signed in as neetpersonalguidance@gmail.com. Name it **Free PDF Leads**.
2. Menu **Extensions → Apps Script**. Delete everything there and paste the code below. Click **Save**.
3. Click **Deploy → New deployment** → gear icon → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** → **Authorize access** → choose the account → *Advanced* → *Go to project* → **Allow**.
4. Copy the **Web app URL** (ends in `/exec`) and send it to Claude. It goes into `free/gate.js` as `ENDPOINT`.

```javascript
const SHEET = 'Leads';
const SITE  = 'https://neetpersonalguidance.github.io/meenakshimaam/';

function doPost(e) {
  const d = JSON.parse(e.postData.contents || '{}');
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Time', 'Type', 'Name', 'Phone', 'Email', 'PDF', 'Page', 'Device']);
    sh.setFrozenRows(1);
  }
  const phone = String(d.phone || '').replace(/\D/g, '').slice(0, 10);
  const email = clean(d.email);
  sh.appendRow([new Date(), clean(d.type), clean(d.name), "'" + phone, email,
                clean(d.pdf), clean(d.page), clean(d.ua)]);

  // Email the PDF link (only links from this website are ever sent)
  const url = String(d.url || '');
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && url.indexOf(SITE) === 0) {
    MailApp.sendEmail({
      to: email,
      name: "NEET Guidance by Meenakshi Ma'am",
      subject: 'Your free PDF: ' + clean(d.pdf),
      htmlBody:
        '<p>Hi ' + esc(d.name) + ',</p>' +
        '<p>Here is your free PDF: <a href="' + url + '"><b>' + esc(d.pdf) + '</b></a></p>' +
        '<p>All free PDFs: <a href="' + SITE + 'free/">' + SITE + 'free/</a></p>' +
        '<p>Want a personal plan till NEET? Chat on WhatsApp: ' +
        '<a href="https://wa.me/919606253579">96062 53579</a></p>' +
        "<p>All the best!<br>Meenakshi Ma'am</p>"
    });
  }
  return ContentService.createTextOutput('ok');
}

// Stops sheet-formula tricks and trims length
function clean(v) {
  let s = String(v || '').slice(0, 150).trim();
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
function esc(v) {
  return String(v || '').slice(0, 150)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
```

Every sign-up and every later download adds a row. Gmail can send about 100 of these emails a day.
