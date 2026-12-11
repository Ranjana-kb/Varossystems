const http = require('http');
const fs = require('fs');
const path = require('path');
const leadsHandler = require('./api/leads');
const exchangeRatesHandler = require('./api/exchange-rates');

const ROOT_DIR = __dirname;
const ENV_PATH = path.join(ROOT_DIR, '.env');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let val = line.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(ENV_PATH);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

const BLOCKED_ROOT_FILES = new Set([
  'server.js',
  'build_site.js',
  'generate_all.js',
  'generate_image.js',
  'pages_core.js',
  'pages_legal.js',
  'pages_resources.js',
  'pages_solutions_pricing.js',
  'render_why_image.js',
  'run_build_and_verify.js',
  'package.json',
  'package-lock.json',
  'netlify.toml',
  '.env',
  '.env.example',
  '.gitignore',
  'README.md'
]);

const BLOCKED_PREFIXES = ['/api/', '/lib/', '/netlify/', '/scripts/', '/.git/', '/node_modules/', '/.env'];

function resolveSafeStaticPath(urlPathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPathname);
  } catch (_) {
    return null;
  }

  const normalized = path.posix.normalize(decodedPath);
  const relPath = normalized === '/' ? '/index.html' : normalized;
  const lowerRel = relPath.toLowerCase();

  for (const prefix of BLOCKED_PREFIXES) {
    if (lowerRel.startsWith(prefix)) return null;
  }

  const baseName = path.posix.basename(relPath);
  if (baseName.startsWith('.') || BLOCKED_ROOT_FILES.has(baseName)) {
    return null;
  }

  const fullPath = path.resolve(ROOT_DIR, '.' + relPath);
  if (!fullPath.startsWith(ROOT_DIR + path.sep)) {
    return null;
  }
  return fullPath;
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (reqUrl.pathname === '/api/leads' || reqUrl.pathname === '/api/leads/health') {
    await leadsHandler(req, res);
    return;
  }

  if (reqUrl.pathname === '/api/exchange-rates') {
    await exchangeRatesHandler(req, res);
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const filePath = resolveSafeStaticPath(reqUrl.pathname);
  if (!filePath || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
});

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, () => {
  console.log(`WatsBuy website server listening on http://localhost:${PORT}`);
});

