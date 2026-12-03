const { appendLeadToSheet, getSheetsConfig } = require('./googleSheetsLeadService');

const MAX_BODY_BYTES = 64 * 1024;

function getCorsHeaders(headers = {}) {
  const allowedOrigin = (process.env.ALLOWED_ORIGIN || '').trim();
  if (!allowedOrigin) return {};
  const reqOrigin = String(headers.origin || headers.Origin || '');
  if (allowedOrigin === '*' || (reqOrigin && reqOrigin === allowedOrigin)) {
    return {
      'Access-Control-Allow-Origin': allowedOrigin === '*' ? '*' : reqOrigin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin'
    };
  }
  return {};
}

function buildJsonResponse(statusCode, payload, extraHeaders = {}) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders
    },
    body: JSON.stringify(payload)
  };
}

async function processLeadsRequest({ method, path, headers = {}, rawBody = '' }) {
  const upperMethod = String(method || 'GET').toUpperCase();
  const cleanPath = String(path || '').split('?')[0].replace(/\/+$/, '');
  const corsHeaders = getCorsHeaders(headers);

  if (upperMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: corsHeaders,
      body: ''
    };
  }

  if (upperMethod === 'GET' && cleanPath.endsWith('/health')) {
    const config = getSheetsConfig();
    return buildJsonResponse(
      config.configured ? 200 : 503,
      {
        ok: config.configured,
        configured: config.configured,
        spreadsheetId: config.spreadsheetId,
        targetTabs: config.targetTabs,
        reason: config.configured ? undefined : config.reason
      },
      corsHeaders
    );
  }

  if (upperMethod !== 'POST') {
    return buildJsonResponse(
      405,
      { ok: false, code: 'METHOD_NOT_ALLOWED', error: 'Method not allowed.' },
      { ...corsHeaders, Allow: 'GET, POST, OPTIONS' }
    );
  }

  try {
    let payload;
    if (typeof rawBody === 'string') {
      if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
        return buildJsonResponse(
          413,
          { ok: false, code: 'PAYLOAD_TOO_LARGE', error: 'Request payload too large.' },
          corsHeaders
        );
      }
      payload = JSON.parse(rawBody || '{}');
    } else if (rawBody && typeof rawBody === 'object') {
      payload = rawBody;
    } else {
      payload = {};
    }

    const result = await appendLeadToSheet(payload);
    return buildJsonResponse(200, result, corsHeaders);
  } catch (err) {
    const statusCode = err instanceof SyntaxError ? 400 : (err.statusCode || 500);
    const code = err instanceof SyntaxError ? 'INVALID_JSON' : (err.code || 'INTERNAL_ERROR');
    console.error(`[leadsEndpoint] ${code} (HTTP ${statusCode}): ${err.message}`);
    const message =
      statusCode >= 500 && code === 'INTERNAL_ERROR'
        ? 'An unexpected server error occurred while saving your submission.'
        : err.message;
    return buildJsonResponse(statusCode, { ok: false, code, error: message }, corsHeaders);
  }
}

module.exports = {
  MAX_BODY_BYTES,
  processLeadsRequest
};

