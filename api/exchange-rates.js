const { processExchangeRatesRequest } = require('../lib/exchangeRatesEndpoint');

module.exports = async function exchangeRatesHandler(req, res) {
  try {
    const response = await processExchangeRatesRequest({
      method: req.method,
      headers: req.headers || {}
    });
    res.writeHead(response.statusCode, response.headers);
    res.end(response.body);
  } catch (err) {
    res.writeHead(500, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(
      JSON.stringify({
        ok: false,
        code: 'INTERNAL_ERROR',
        error: err.message || 'Unable to load exchange rates.'
      })
    );
  }
};

