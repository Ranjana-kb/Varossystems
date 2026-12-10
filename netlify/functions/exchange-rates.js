const { processExchangeRatesRequest } = require('../../lib/exchangeRatesEndpoint');

exports.handler = async function handler(event) {
  return processExchangeRatesRequest({
    method: event && event.httpMethod,
    headers: (event && event.headers) || {}
  });
};

