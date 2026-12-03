const { processLeadsRequest } = require('../lib/leadsEndpoint');

const MAX_BODY_BYTES = 64 * 1024;

function readRequestBody(req) {
  if (req.body !== undefined && req.body !== null) {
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
        err.code = 'PAYLOAD_TOO_LARGE';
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

module.exports = async function leadsHandler(req, res) {
  try {
    const rawBody = req.method === 'POST' ? await readRequestBody(req) : '';
    const response = await processLeadsRequest({
      method: req.method,
      path: req.url || '',
      headers: req.headers || {},
      rawBody
    });
    res.writeHead(response.statusCode, response.headers);
    res.end(response.body);
  } catch (err) {
    const statusCode = err.statusCode || 500;
    const code = err.code || 'INTERNAL_ERROR';
    res.writeHead(statusCode, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(JSON.stringify({ ok: false, code, error: err.message }));
  }
};
