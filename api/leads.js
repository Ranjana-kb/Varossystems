const { appendLeadToSheet, getSheetsConfig } = require('../lib/googleSheetsLeadService');

const MAX_BODY_BYTES = 64 * 1024;

function readRequestBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      return Promise.resolve(req.body);
    }
    return Promise.resolve(req.body);
  }

  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;

    req.on('data', chunk => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        const err = new Error('Request payload too large.');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf8'));
    });

    req.on('error', err => reject(err));
  });
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders
  });
  res.end(body);
}

function getCorsHeaders(req) {
  const allowedOrigin = (process.env.ALLOWED_ORIGIN || '').trim();
  if (!allowedOrigin) return {};
  const reqOrigin = req.headers && req.headers.origin ? String(req.headers.origin) : '';
  if (allowedOrigin === '*' || (reqOrigin && reqOrigin === allowedOrigin)) {
    return {
      'Access-Control-Allow-Origin': allowedOrigin === '*' ? '*' : reqOrigin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin'
    };
  }
  return {};
}

module.exports = async function leadsHandler(req, res) {
  const corsHeaders = getCorsHeaders(req);
  const reqPath = (req.url || '').split('?')[0];

  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders);
    res.end();
    return;
  }

  if (req.method === 'GET' && reqPath === '/api/leads/health') {
    const config = getSheetsConfig();
    sendJson(
      res,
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
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, code: 'METHOD_NOT_ALLOWED', error: 'Method not allowed.' }, {
      ...corsHeaders,
      Allow: 'POST, OPTIONS'
    });
    return;
  }

  try {
    const rawBody = await readRequestBody(req);
    const payload = typeof rawBody === 'string' ? JSON.parse(rawBody || '{}') : rawBody;
    const result = await appendLeadToSheet(payload);
    sendJson(res, 200, result, corsHeaders);
  } catch (err) {
    const statusCode = err instanceof SyntaxError ? 400 : (err.statusCode || 500);
    const code = err instanceof SyntaxError ? 'INVALID_JSON' : (err.code || 'INTERNAL_ERROR');
    console.error(`[leadsHandler] ${code} (HTTP ${statusCode}): ${err.message}`);
    const message =
      statusCode >= 500 && code === 'INTERNAL_ERROR'
        ? 'An unexpected server error occurred while saving your submission.'
        : err.message;
    sendJson(res, statusCode, { ok: false, code, error: message }, corsHeaders);
  }
};

