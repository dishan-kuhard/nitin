/**
 * requestId middleware  [mount GLOBALLY in app.js]
 *
 * Exports a middleware function that adds a UUID to the request and response.
 */

const { randomUUID } = require('crypto');

module.exports = function requestId(req, res, next) {
  req.id = randomUUID();
  res.setHeader('X-Request-Id', req.id);
  next();
};
