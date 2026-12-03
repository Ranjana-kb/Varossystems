const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DEFAULT_SPREADSHEET_ID = '1yR1H8JZItPiU6bqnn6ltY3CjNcoAGIBpEVMwdRw-PjY';
const SHEETS_SCOPE = 'https://www.googleapis.com/auth/spreadsheets';
const TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token';
const SHEETS_API_BASE = 'https://sheets.googleapis.com/v4/spreadsheets';

const FORM_CONFIGS = {
  'Start Your 7-Day Free Trial': {
    tabName: 'Start Your 7-Day Free Trial',
    requiredFields: [
      'trialName',
      'trialEmail',
      'trialPhone',
      'trialCompany',
      'trialOrderVolume',
      'trialInterest',
      'trialCountry',
      'trialAddress'
    ],
    columns: [
      { header: 'Submission Timestamp', source: 'timestamp' },
      { header: 'Form Name', source: 'formName' },
      { header: 'Page URL', source: 'pageUrl' },
      { header: 'Full Name', field: 'trialName', maxLen: 300 },
      { header: 'Business Email', field: 'trialEmail', maxLen: 320 },
      { header: 'WhatsApp Number', field: 'trialPhone', maxLen: 100 },
      { header: 'Company / Business Name', field: 'trialCompany', maxLen: 300 },
      { header: 'Monthly Orders', field: 'trialOrderVolume', maxLen: 120 },
      { header: 'Area of Interest', field: 'trialInterest', maxLen: 300 },
      { header: 'Country', field: 'trialCountry', maxLen: 120 },
      { header: 'Business Address', field: 'trialAddress', maxLen: 500 },
      { header: 'Notes & Requirements', field: 'trialMessage', maxLen: 2000 },
      { header: 'Submission ID', source: 'submissionId' }
    ]
  },
  'Send Us a Message': {
    tabName: 'Send Us a Message',
    requiredFields: [
      'contactName',
      'contactEmail',
      'contactInterest',
      'contactMessage'
    ],
    columns: [
      { header: 'Submission Timestamp', source: 'timestamp' },
      { header: 'Form Name', source: 'formName' },
      { header: 'Page URL', source: 'pageUrl' },
      { header: 'Full Name', field: 'contactName', maxLen: 300 },
      { header: 'Business Email', field: 'contactEmail', maxLen: 320 },
      { header: 'Phone / WhatsApp', field: 'contactPhone', maxLen: 100 },
      { header: 'Company Name', field: 'contactCompany', maxLen: 300 },
      { header: "I'm Interested In", field: 'contactInterest', maxLen: 300 },
      { header: 'How Can We Help?', field: 'contactMessage', maxLen: 2000 },
      { header: 'Submission ID', source: 'submissionId' }
    ]
  },
  'Enterprise Consultation Request': {
    tabName: 'Enterprise Consultation Request',
    requiredFields: [
      'enterpriseName',
      'enterpriseCompany',
      'enterpriseEmail',
      'enterprisePhone',
      'enterpriseRequirements'
    ],
    columns: [
      { header: 'Submission Timestamp', source: 'timestamp' },
      { header: 'Form Name', source: 'formName' },
      { header: 'Page URL', source: 'pageUrl' },
      { header: 'Full Name', field: 'enterpriseName', maxLen: 300 },
      { header: 'Company Name', field: 'enterpriseCompany', maxLen: 300 },
      { header: 'Business Email', field: 'enterpriseEmail', maxLen: 320 },
      { header: 'Phone / WhatsApp', field: 'enterprisePhone', maxLen: 100 },
      { header: 'Country', field: 'enterpriseCountry', maxLen: 120 },
      { header: 'Estimated Monthly Message Volume', field: 'enterpriseVolume', maxLen: 120 },
      { header: 'Primary Requirements', field: 'enterpriseRequirements', maxLen: 300 },
      { header: 'Tell Us About Your Project', field: 'enterpriseDetails', maxLen: 2000 },
      { header: 'Submission ID', source: 'submissionId' }
    ]
  },
  'Apply as a Partner': {
    tabName: 'Apply as a Partner',
    requiredFields: [
      'partnerName',
      'agencyName',
      'partnerEmail',
      'partnerPhone',
      'partnerCountry',
      'partnerAddress'
    ],
    columns: [
      { header: 'Submission Timestamp', source: 'timestamp' },
      { header: 'Form Name', source: 'formName' },
      { header: 'Page URL', source: 'pageUrl' },
      { header: 'Full Name', field: 'partnerName', maxLen: 300 },
      { header: 'Agency / Company Name', field: 'agencyName', maxLen: 300 },
      { header: 'Business Email Address', field: 'partnerEmail', maxLen: 320 },
      { header: 'WhatsApp Phone Number', field: 'partnerPhone', maxLen: 100 },
      { header: 'Country', field: 'partnerCountry', maxLen: 120 },
      { header: 'Business Address & Location', field: 'partnerAddress', maxLen: 500 },
      { header: 'Tell Us About Your Client Base & Goals', field: 'partnerMessage', maxLen: 2000 },
      { header: 'Submission ID', source: 'submissionId' }
    ]
  },
  'Schedule Your Platform Demo': {
    tabName: 'Schedule Your Platform Demo',
    requiredFields: [
      'contactName',
      'contactEmail',
      'contactPhone',
      'contactCompany',
      'orderVolume',
      'contactInterest',
      'demoDate',
      'demoMeetingMode',
      'demoTime',
      'contactCountry',
      'contactAddress'
    ],
    columns: [
      { header: 'Submission Timestamp', source: 'timestamp' },
      { header: 'Form Name', source: 'formName' },
      { header: 'Page URL', source: 'pageUrl' },
      { header: 'Full Name', field: 'contactName', maxLen: 300 },
      { header: 'Business Email', field: 'contactEmail', maxLen: 320 },
      { header: 'WhatsApp Number', field: 'contactPhone', maxLen: 100 },
      { header: 'Company / Business Name', field: 'contactCompany', maxLen: 300 },
      { header: 'Monthly Orders', field: 'orderVolume', maxLen: 120 },
      { header: 'Area of Interest', field: 'contactInterest', maxLen: 300 },
      { header: 'Preferred Date', field: 'demoDate', maxLen: 40 },
      { header: 'Meeting Mode', field: 'demoMeetingMode', maxLen: 40 },
      { header: 'Preferred Time', field: 'demoTime', maxLen: 60 },
      { header: 'Country', field: 'contactCountry', maxLen: 120 },
      { header: 'Business Address', field: 'contactAddress', maxLen: 500 },
      { header: 'Notes & Requirements', field: 'contactMessage', maxLen: 2000 },
      { header: 'Submission ID', source: 'submissionId' }
    ]
  }
};

const FORM_TAB_MAP = Object.fromEntries(
  Object.entries(FORM_CONFIGS).map(([formName, cfg]) => [formName, cfg.tabName])
);

let cachedToken = null;
const processedSubmissionIds = new Map();
const recentPayloadFingerprints = new Map();
const SUBMISSION_ID_TTL_MS = 5 * 60 * 1000;
const PAYLOAD_DEDUPE_TTL_MS = 30 * 1000;

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function pruneMapByAge(map, maxAgeMs) {
  const cutoff = Date.now() - maxAgeMs;
  for (const [key, entry] of map.entries()) {
    if (entry.timestamp < cutoff) {
      map.delete(key);
    }
  }
}

function getSheetsConfig() {
  const spreadsheetId = (process.env.GOOGLE_SHEETS_SPREADSHEET_ID || DEFAULT_SPREADSHEET_ID).trim();

  let clientEmail = (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || '').trim();
  let privateKey = (process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || '').replace(/\\n/g, '\n').trim();

  if ((!clientEmail || !privateKey) && process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    try {
      const rawJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON.trim();
      const decoded = rawJson.startsWith('{')
        ? rawJson
        : Buffer.from(rawJson, 'base64').toString('utf8');
      const parsed = JSON.parse(decoded);
      if (parsed.client_email) clientEmail = String(parsed.client_email).trim();
      if (parsed.private_key) privateKey = String(parsed.private_key).replace(/\\n/g, '\n').trim();
    } catch (_) {
      return {
        configured: false,
        spreadsheetId,
        targetTabs: FORM_TAB_MAP,
        reason: 'GOOGLE_SERVICE_ACCOUNT_JSON is not valid JSON or base64-encoded JSON.'
      };
    }
  }

  if ((!clientEmail || !privateKey) && process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    try {
      const credPath = path.resolve(process.cwd(), process.env.GOOGLE_APPLICATION_CREDENTIALS.trim());
      if (fs.existsSync(credPath)) {
        const parsed = JSON.parse(fs.readFileSync(credPath, 'utf8'));
        if (parsed.client_email) clientEmail = String(parsed.client_email).trim();
        if (parsed.private_key) privateKey = String(parsed.private_key).replace(/\\n/g, '\n').trim();
      } else {
        return {
          configured: false,
          spreadsheetId,
          targetTabs: FORM_TAB_MAP,
          reason: 'GOOGLE_APPLICATION_CREDENTIALS file not found at configured path.'
        };
      }
    } catch (_) {
      return {
        configured: false,
        spreadsheetId,
        targetTabs: FORM_TAB_MAP,
        reason: 'GOOGLE_APPLICATION_CREDENTIALS file could not be parsed as service account JSON.'
      };
    }
  }

  const looksLikePlaceholder =
    !clientEmail ||
    !privateKey ||
    clientEmail.includes('your-service-account@') ||
    clientEmail.includes('your-project.iam.gserviceaccount.com') ||
    privateKey.includes('...') ||
    !privateKey.includes('BEGIN PRIVATE KEY');

  if (looksLikePlaceholder) {
    return {
      configured: false,
      spreadsheetId,
      targetTabs: FORM_TAB_MAP,
      reason: 'Missing or placeholder Google Service Account credentials in server environment.'
    };
  }

  return {
    configured: true,
    spreadsheetId,
    targetTabs: FORM_TAB_MAP,
    clientEmail,
    privateKey
  };
}

async function getGoogleAccessToken(config) {
  if (cachedToken && cachedToken.email === config.clientEmail && Date.now() < cachedToken.expiresAt - 60000) {
    return cachedToken.token;
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = base64UrlEncode(JSON.stringify({
    iss: config.clientEmail,
    scope: SHEETS_SCOPE,
    aud: TOKEN_ENDPOINT,
    iat: nowSec,
    exp: nowSec + 3600
  }));

  const signingInput = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = base64UrlEncode(signer.sign(config.privateKey));
  const assertion = `${signingInput}.${signature}`;

  const tokenRes = await fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    }).toString()
  });

  const tokenJson = await tokenRes.json().catch(() => ({}));
  if (!tokenRes.ok || !tokenJson.access_token) {
    const detail = tokenJson.error_description || tokenJson.error || `HTTP ${tokenRes.status}`;
    const err = new Error(`Failed to obtain Google OAuth token: ${detail}`);
    err.statusCode = 502;
    err.code = 'GOOGLE_AUTH_FAILED';
    throw err;
  }

  cachedToken = {
    email: config.clientEmail,
    token: tokenJson.access_token,
    expiresAt: Date.now() + (Number(tokenJson.expires_in) || 3600) * 1000
  };
  return cachedToken.token;
}

async function sheetsFetch(url, accessToken, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const rawMsg = (data.error && data.error.message) || `Google Sheets API HTTP ${res.status}`;
    const lowerMsg = rawMsg.toLowerCase();
    let friendlyMsg = rawMsg;
    let statusCode = 502;
    let code = 'GOOGLE_SHEETS_API_ERROR';

    if (res.status === 403 && (lowerMsg.includes('has not been used in project') || lowerMsg.includes('is disabled'))) {
      statusCode = 503;
      code = 'SHEETS_API_DISABLED';
      friendlyMsg = 'Configuration error: The Google Sheets API is not enabled in the Google Cloud project for the server credentials.';
    } else if (res.status === 403 || res.status === 404) {
      statusCode = 503;
      code = 'SHEETS_PERMISSION_DENIED';
      friendlyMsg = 'Configuration error: The server identity does not have Editor access to this Google Spreadsheet, or the spreadsheet ID is invalid.';
    }

    const err = new Error(friendlyMsg);
    err.statusCode = statusCode;
    err.code = code;
    err.googleStatus = res.status;
    throw err;
  }
  return data;
}

function escapeSheetTabName(tabName) {
  return `'${String(tabName).replace(/'/g, "''")}'`;
}

async function ensureTabAndHeaders(spreadsheetId, tabName, expectedHeaders, accessToken) {
  const metaUrl = `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}?fields=sheets.properties(sheetId,title)`;
  const meta = await sheetsFetch(metaUrl, accessToken, { method: 'GET' });
  const existingSheets = Array.isArray(meta.sheets) ? meta.sheets : [];
  const hasTab = existingSheets.some(
    s => s.properties && String(s.properties.title) === tabName
  );

  if (!hasTab) {
    const batchUrl = `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}:batchUpdate`;
    await sheetsFetch(batchUrl, accessToken, {
      method: 'POST',
      body: JSON.stringify({
        requests: [
          {
            addSheet: {
              properties: { title: tabName }
            }
          }
        ]
      })
    });
  }

  const escapedTab = escapeSheetTabName(tabName);
  const headerRange = encodeURIComponent(`${escapedTab}!1:1`);
  const headerRes = await sheetsFetch(
    `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}/values/${headerRange}`,
    accessToken,
    { method: 'GET' }
  );

  const firstRow = Array.isArray(headerRes.values) && headerRes.values[0] ? headerRes.values[0] : [];
  const hasHeaders = firstRow.some(cell => String(cell || '').trim() !== '');

  if (!hasHeaders) {
    const appendHeaderRange = encodeURIComponent(`${escapedTab}!A1`);
    await sheetsFetch(
      `${SHEETS_API_BASE}/${encodeURIComponent(spreadsheetId)}/values/${appendHeaderRange}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
      accessToken,
      {
        method: 'POST',
        body: JSON.stringify({ values: [expectedHeaders] })
      }
    );
    return expectedHeaders;
  }

  return firstRow.map(h => String(h || '').trim());
}

function normalizeField(value, maxLen = 2000) {
  if (value === null || value === undefined) return '';
  return String(value).trim().slice(0, maxLen);
}

function validateSubmission(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { valid: false, error: 'Invalid request body.' };
  }

  if (payload.tabName !== undefined || payload.sheetTab !== undefined) {
    return { valid: false, error: 'Target worksheet tab cannot be specified by the client.' };
  }

  const formName = normalizeField(payload.formName, 120);
  if (!Object.prototype.hasOwnProperty.call(FORM_CONFIGS, formName)) {
    return { valid: false, error: 'Unsupported form submission.' };
  }

  const formConfig = FORM_CONFIGS[formName];
  const fields = payload.fields && typeof payload.fields === 'object' && !Array.isArray(payload.fields)
    ? payload.fields
    : {};

  for (const fieldKey of formConfig.requiredFields) {
    const val = normalizeField(fields[fieldKey], 2000);
    if (!val) {
      return {
        valid: false,
        error: `Please complete all required fields before submitting (${fieldKey}).`
      };
    }
  }

  const emailVal = normalizeField(
    fields.trialEmail || fields.contactEmail || fields.enterpriseEmail || fields.partnerEmail,
    320
  );
  if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  const pageUrl = normalizeField(payload.pageUrl, 2048);
  const submissionId = normalizeField(payload.submissionId, 128) || crypto.randomUUID();

  return {
    valid: true,
    formName,
    tabName: formConfig.tabName,
    formConfig,
    pageUrl,
    submissionId,
    fields
  };
}

function buildRowRecord(validated, submittedAt) {
  const f = validated.fields;
  const record = {};
  for (const col of validated.formConfig.columns) {
    if (col.source === 'timestamp') {
      record[col.header] = submittedAt;
    } else if (col.source === 'formName') {
      record[col.header] = validated.formName;
    } else if (col.source === 'pageUrl') {
      record[col.header] = validated.pageUrl;
    } else if (col.source === 'submissionId') {
      record[col.header] = validated.submissionId;
    } else if (col.field) {
      record[col.header] = normalizeField(f[col.field], col.maxLen || 2000);
    }
  }
  return record;
}

function alignRowToHeaders(headers, record) {
  const byLower = new Map();
  for (const [k, v] of Object.entries(record)) {
    byLower.set(k.toLowerCase(), v);
  }
  return headers.map(h => {
    const key = String(h || '').trim().toLowerCase();
    return byLower.has(key) ? byLower.get(key) : '';
  });
}

async function appendLeadToSheet(payload) {
  const validated = validateSubmission(payload);
  if (!validated.valid) {
    const err = new Error(validated.error);
    err.statusCode = 400;
    err.code = 'VALIDATION_ERROR';
    throw err;
  }

  pruneMapByAge(processedSubmissionIds, SUBMISSION_ID_TTL_MS);
  pruneMapByAge(recentPayloadFingerprints, PAYLOAD_DEDUPE_TTL_MS);

  if (processedSubmissionIds.has(validated.submissionId)) {
    return {
      ok: true,
      duplicate: true,
      submissionId: validated.submissionId,
      sheetTab: validated.tabName,
      message: 'This submission has already been recorded.'
    };
  }

  const submittedAt = new Date().toISOString();
  const record = buildRowRecord(validated, submittedAt);

  const fingerprintInput = JSON.stringify({
    formName: validated.formName,
    tabName: validated.tabName,
    fields: validated.formConfig.columns
      .filter(c => c.field)
      .map(c => [c.field, record[c.header]])
  });
  const fingerprint = crypto.createHash('sha256').update(fingerprintInput).digest('hex');

  if (recentPayloadFingerprints.has(fingerprint)) {
    const err = new Error('This enquiry was just submitted. Please wait a moment before submitting again.');
    err.statusCode = 409;
    err.code = 'DUPLICATE_SUBMISSION';
    throw err;
  }

  const config = getSheetsConfig();
  if (!config.configured) {
    const err = new Error(
      'Unable to save your submission right now because Google Sheets integration credentials are not configured on the server.'
    );
    err.statusCode = 503;
    err.code = 'SHEETS_NOT_CONFIGURED';
    throw err;
  }

  const accessToken = await getGoogleAccessToken(config);
  const expectedHeaders = validated.formConfig.columns.map(c => c.header);
  const headers = await ensureTabAndHeaders(
    config.spreadsheetId,
    validated.tabName,
    expectedHeaders,
    accessToken
  );
  const rowValues = alignRowToHeaders(headers, record);

  const escapedTab = escapeSheetTabName(validated.tabName);
  const appendRange = encodeURIComponent(`${escapedTab}!A1`);
  const appendRes = await sheetsFetch(
    `${SHEETS_API_BASE}/${encodeURIComponent(config.spreadsheetId)}/values/${appendRange}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({ values: [rowValues] })
    }
  );

  processedSubmissionIds.set(validated.submissionId, { timestamp: Date.now() });
  recentPayloadFingerprints.set(fingerprint, { timestamp: Date.now() });

  return {
    ok: true,
    duplicate: false,
    submissionId: validated.submissionId,
    submittedAt,
    sheetTab: validated.tabName,
    updatedRange: appendRes.updates && appendRes.updates.updatedRange ? appendRes.updates.updatedRange : null
  };
}

module.exports = {
  FORM_CONFIGS,
  FORM_TAB_MAP,
  getSheetsConfig,
  validateSubmission,
  buildRowRecord,
  alignRowToHeaders,
  appendLeadToSheet
};

