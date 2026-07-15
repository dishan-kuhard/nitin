/**
 * timing middleware  [mount GLOBALLY in app.js]
 *
 * Logs how long the request took once the response finishes.
 */

module.exports = function timing(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const elapsed = Date.now() - start;
    const requestId = req.id ? `[${req.id.substring(0, 8)}]` : '[unknown]';
    const path = req.originalUrl || req.path;
    console.log(`${requestId} ${req.method} ${path} took ${elapsed}ms`);
  });

  next();
};
