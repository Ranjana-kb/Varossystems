const DEFAULT_PRIMARY_URL = 'https://open.er-api.com/v6/latest/USD';
const DEFAULT_FALLBACK_URL = 'https://api.frankfurter.app/latest?from=USD';
const DEFAULT_CACHE_TTL_SECONDS = 3600;
const REQUEST_TIMEOUT_MS = 6000;

let cachedRatesPayload = null;
let cachedAtMs = 0;

function getCorsHeaders(headers = {}) {
  const allowedOrigin = (process.env.ALLOWED_ORIGIN || '').trim();
  if (!allowedOrigin) return {};
  const reqOrigin = String(headers.origin || headers.Origin || '');
  if (allowedOrigin === '*' || (reqOrigin && reqOrigin === allowedOrigin)) {
    return {
      'Access-Control-Allow-Origin': allowedOrigin === '*' ? '*' : reqOrigin,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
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
      'Cache-Control': statusCode === 200 ? 'public, max-age=900' : 'no-store',
      ...extraHeaders
    },
    body: JSON.stringify(payload)
  };
}

function getCacheTtlMs() {
  const raw = Number(process.env.EXCHANGE_RATE_CACHE_TTL_SECONDS);
  if (Number.isFinite(raw) && raw >= 60) {
    return raw * 1000;
  }
  return DEFAULT_CACHE_TTL_SECONDS * 1000;
}

function normalizeRatesObject(data) {
  if (!data || typeof data !== 'object') return null;

  let rawRates = null;
  if (data.rates && typeof data.rates === 'object') {
    rawRates = data.rates;
  } else if (data.conversion_rates && typeof data.conversion_rates === 'object') {
    rawRates = data.conversion_rates;
  } else if (data.quotes && typeof data.quotes === 'object') {
    rawRates = {};
    for (const [k, v] of Object.entries(data.quotes)) {
      const code = k.startsWith('USD') && k.length === 6 ? k.slice(3) : k;
      rawRates[code] = v;
    }
  }

  if (!rawRates) return null;

  const cleanRates = {};
  for (const [code, value] of Object.entries(rawRates)) {
    if (!/^[A-Z]{3}$/.test(code)) continue;
    const num = Number(value);
    if (Number.isFinite(num) && num > 0) {
      cleanRates[code] = num;
    }
  }

  if (Object.keys(cleanRates).length === 0) return null;
  cleanRates.USD = 1;
  return cleanRates;
}

async function fetchProviderRates(url, apiKey) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    let targetUrl = url;
    const headers = { Accept: 'application/json' };

    if (apiKey) {
      if (targetUrl.includes('{API_KEY}')) {
        targetUrl = targetUrl.replace(/\{API_KEY\}/g, encodeURIComponent(apiKey));
      } else {
        headers.apikey = apiKey;
        headers.Authorization = `Bearer ${apiKey}`;
      }
    }

    const res = await fetch(targetUrl, {
      method: 'GET',
      headers,
      signal: controller.signal
    });
    if (!res.ok) {
      throw new Error(`Upstream FX provider returned HTTP ${res.status}`);
    }
    const json = await res.json();
    if (json && json.result === 'error') {
      throw new Error(json['error-type'] || 'Upstream FX provider error');
    }

    const rates = normalizeRatesObject(json);
    if (!rates) {
      throw new Error('Upstream FX provider returned invalid rate data');
    }

    return {
      ok: true,
      base: 'USD',
      rates,
      updatedAt: json.time_last_update_utc || json.date || new Date().toISOString(),
      provider: new URL(targetUrl).hostname
    };
  } finally {
    clearTimeout(timer);
  }
}

async function loadLiveRates() {
  const ttlMs = getCacheTtlMs();
  if (cachedRatesPayload && Date.now() - cachedAtMs < ttlMs) {
    return { ...cachedRatesPayload, cached: true };
  }

  const customUrl = (process.env.EXCHANGE_RATE_API_URL || '').trim();
  const apiKey = (process.env.EXCHANGE_RATE_API_KEY || '').trim();
  const candidates = customUrl
    ? [{ url: customUrl, apiKey }]
    : [
        { url: DEFAULT_PRIMARY_URL, apiKey: '' },
        { url: DEFAULT_FALLBACK_URL, apiKey: '' }
      ];

  let lastError = null;
  for (const candidate of candidates) {
    try {
      const payload = await fetchProviderRates(candidate.url, candidate.apiKey);
      cachedRatesPayload = payload;
      cachedAtMs = Date.now();
      return { ...payload, cached: false };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error('Unable to load live exchange rates.');
}

async function processExchangeRatesRequest({ method, headers = {} }) {
  const upperMethod = String(method || 'GET').toUpperCase();
  const corsHeaders = getCorsHeaders(headers);

  if (upperMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' };
  }

  if (upperMethod !== 'GET') {
    return buildJsonResponse(
      405,
      { ok: false, code: 'METHOD_NOT_ALLOWED', error: 'Method not allowed.' },
      { ...corsHeaders, Allow: 'GET, OPTIONS' }
    );
  }

  try {
    const payload = await loadLiveRates();
    return buildJsonResponse(200, payload, corsHeaders);
  } catch (err) {
    console.error(`[exchangeRatesEndpoint] ${err.message}`);
    return buildJsonResponse(
      503,
      {
        ok: false,
        code: 'EXCHANGE_RATE_UNAVAILABLE',
        error: 'Live exchange rates are currently unavailable. Displaying USD prices.'
      },
      corsHeaders
    );
  }
}

module.exports = {
  processExchangeRatesRequest
};

