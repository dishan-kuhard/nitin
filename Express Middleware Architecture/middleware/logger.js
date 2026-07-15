/**
 * logger middleware  [mount GLOBALLY in app.js]
 *
 * Logs the request method, path, and final status once the response finishes.
 */

module.exports = function logger(req, res, next) {
  res.on('finish', () => {
    const requestId = req.id ? `[${req.id.substring(0, 8)}]` : '[unknown]';
    const path = req.originalUrl || req.path;
    console.log(`${requestId} ${req.method} ${path} ${res.statusCode}`);
  });

  next();
};
