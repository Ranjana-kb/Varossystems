const fs = require('fs');
const os = require('os');
const path = require('path');

const DEFAULT_FREECURRENCY_URL = 'https://api.freecurrencyapi.com/v1/latest?base_currency=USD';
const DEFAULT_BASE_CURRENCY = 'USD';
const DEFAULT_CACHE_TTL_SECONDS = 86400; // 24 hours (whole day)
const REQUEST_TIMEOUT_MS = 8000;
const DISK_CACHE_PATH = path.join(os.tmpdir(), 'watsbuy-freecurrency-cache.json');

let cachedRatesPayload = null;
let cachedDayKey = '';
let cachedAtMs = 0;

function getUtcDayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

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
      'Cache-Control': statusCode === 200 ? 'public, max-age=3600' : 'no-store',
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
  if (data.data && typeof data.data === 'object') {
    // FreeCurrencyAPI response format: { data: { EUR: 0.91..., ... } }
    rawRates = data.data;
  } else if (data.rates && typeof data.rates === 'object') {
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
  cleanRates[DEFAULT_BASE_CURRENCY] = 1;
  return cleanRates;
}

function readDiskCache(dayKey, ttlMs) {
  try {
    if (!fs.existsSync(DISK_CACHE_PATH)) return null;
    const raw = fs.readFileSync(DISK_CACHE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      parsed.dayKey !== dayKey ||
      !parsed.cachedAtMs ||
      Date.now() - parsed.cachedAtMs >= ttlMs ||
      !parsed.payload ||
      !parsed.payload.rates
    ) {
      return null;
    }
    return parsed;
  } catch (_) {
    return null;
  }
}

function writeDiskCache(dayKey, nowMs, payload) {
  try {
    fs.writeFileSync(
      DISK_CACHE_PATH,
      JSON.stringify({ dayKey, cachedAtMs: nowMs, payload }),
      'utf8'
    );
  } catch (_) {
    // Ignore read-only filesystem errors
  }
}

async function fetchFreeCurrencyRates(url, apiKey) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const parsedUrl = new URL(url);
    if (!parsedUrl.searchParams.has('base_currency') && parsedUrl.hostname.includes('freecurrencyapi.com')) {
      parsedUrl.searchParams.set('base_currency', DEFAULT_BASE_CURRENCY);
    }

    let targetUrl = parsedUrl.toString();
    const headers = { Accept: 'application/json' };

    if (apiKey) {
      if (targetUrl.includes('{API_KEY}')) {
        targetUrl = targetUrl.replace(/\{API_KEY\}/g, encodeURIComponent(apiKey));
      } else {
        headers.apikey = apiKey;
      }
    }

    const res = await fetch(targetUrl, {
      method: 'GET',
      headers,
      signal: controller.signal
    });

    const json = await res.json().catch(() => null);
    if (!res.ok) {
      const msg = (json && (json.message || json.error)) || `HTTP ${res.status}`;
      throw new Error(`FreeCurrencyAPI returned ${msg}`);
    }
    if (json && json.errors && Object.keys(json.errors).length > 0) {
      throw new Error(json.message || 'FreeCurrencyAPI validation error');
    }

    const rates = normalizeRatesObject(json);
    if (!rates) {
      throw new Error('FreeCurrencyAPI returned invalid rate data');
    }

    const todayKey = getUtcDayKey();
    return {
      ok: true,
      base: DEFAULT_BASE_CURRENCY,
      dateKey: todayKey,
      rates,
      updatedAt: new Date().toISOString(),
      provider: new URL(targetUrl).hostname
    };
  } finally {
    clearTimeout(timer);
  }
}

async function loadLiveRates(options = {}) {
  const fetchFn = options.fetchRates || fetchFreeCurrencyRates;
  const ttlMs = getCacheTtlMs();
  const todayKey = getUtcDayKey();

  if (cachedRatesPayload && cachedDayKey === todayKey && Date.now() - cachedAtMs < ttlMs) {
    return { ...cachedRatesPayload, cached: true };
  }

  const diskCached = readDiskCache(todayKey, ttlMs);
  if (diskCached) {
    cachedRatesPayload = diskCached.payload;
    cachedDayKey = diskCached.dayKey;
    cachedAtMs = diskCached.cachedAtMs;
    return { ...cachedRatesPayload, cached: true };
  }

  const apiUrl = (
    process.env.FREECURRENCYAPI_URL ||
    process.env.EXCHANGE_RATE_API_URL ||
    DEFAULT_FREECURRENCY_URL
  ).trim();
  const apiKey = (
    process.env.FREECURRENCYAPI_KEY ||
    process.env.EXCHANGE_RATE_API_KEY ||
    ''
  ).trim();

  if (!apiKey && apiUrl.includes('freecurrencyapi.com') && !apiUrl.includes('apikey=')) {
    const err = new Error(
      'FreeCurrencyAPI key (FREECURRENCYAPI_KEY) is not configured. Displaying base USD prices.'
    );
    err.code = 'FREECURRENCYAPI_KEY_MISSING';
    throw err;
  }

  const payload = await fetchFn(apiUrl, apiKey);
  const nowMs = Date.now();
  cachedRatesPayload = payload;
  cachedDayKey = payload.dateKey || todayKey;
  cachedAtMs = nowMs;
  writeDiskCache(cachedDayKey, nowMs, payload);

  return { ...payload, cached: false };
}

function resetCacheForTests() {
  cachedRatesPayload = null;
  cachedDayKey = '';
  cachedAtMs = 0;
  try {
    if (fs.existsSync(DISK_CACHE_PATH)) fs.unlinkSync(DISK_CACHE_PATH);
  } catch (_) {
    // Ignore
  }
}

async function processExchangeRatesRequest({ method, headers = {} }, options = {}) {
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
    const payload = await loadLiveRates(options);
    return buildJsonResponse(200, payload, corsHeaders);
  } catch (err) {
    const code = err.code || 'EXCHANGE_RATE_UNAVAILABLE';
    console.error(`[exchangeRatesEndpoint] ${code}: ${err.message}`);
    return buildJsonResponse(
      503,
      {
        ok: false,
        code,
        error: err.message || 'Live exchange rates are currently unavailable. Displaying USD prices.'
      },
      corsHeaders
    );
  }
}

module.exports = {
  processExchangeRatesRequest,
  normalizeRatesObject,
  resetCacheForTests
};
