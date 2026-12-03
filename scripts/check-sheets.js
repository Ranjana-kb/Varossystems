const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  for (const rawLine of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx <= 0) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = val;
  }
}

const { getSheetsConfig } = require('../lib/googleSheetsLeadService');

async function main() {
  const config = getSheetsConfig();
  if (!config.configured) {
    console.error('NOT CONFIGURED:', config.reason);
    process.exit(1);
  }

  console.log('Service account email:', config.clientEmail);
  console.log('Target spreadsheet ID:', config.spreadsheetId);
  console.log('Configured form-to-tab mapping:', config.targetTabs);

  const b64u = v => Buffer.from(v).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  const now = Math.floor(Date.now() / 1000);
  const header = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = b64u(JSON.stringify({
    iss: config.clientEmail,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  }));
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${header}.${claims}`);
  signer.end();
  const assertion = `${header}.${claims}.${b64u(signer.sign(config.privateKey))}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    }).toString()
  });
  const tokenData = await tokenRes.json();
  if (!tokenRes.ok || !tokenData.access_token) {
    console.error('OAuth token error:', tokenData);
    process.exit(1);
  }

  const metaRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(config.spreadsheetId)}?fields=properties.title,sheets.properties(sheetId,title)`,
    { headers: { Authorization: `Bearer ${tokenData.access_token}` } }
  );
  const metaData = await metaRes.json();
  if (!metaRes.ok) {
    console.error('Sheets API check failed:', metaData);
    process.exit(1);
  }

  const existingTitles = (metaData.sheets || []).map(s => s.properties.title);
  console.log('Connected! Spreadsheet title:', metaData.properties && metaData.properties.title);
  console.log('Existing tabs:', existingTitles);
  const missingTabs = Object.values(config.targetTabs).filter(t => !existingTitles.includes(t));
  console.log('Tabs to auto-create on first submission:', missingTabs);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

