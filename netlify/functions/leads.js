const { processLeadsRequest } = require('../../lib/leadsEndpoint');

exports.handler = async function handler(event) {
  let rawBody = '';
  if (event && event.body) {
    rawBody = event.isBase64Encoded
      ? Buffer.from(event.body, 'base64').toString('utf8')
      : String(event.body);
  }

  const reqPath = (event && (event.path || event.rawUrl)) || '';
  return processLeadsRequest({
    method: event && event.httpMethod,
    path: reqPath,
    headers: (event && event.headers) || {},
    rawBody
  });
};

