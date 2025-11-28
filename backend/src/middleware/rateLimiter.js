const rateLimit = require('express-rate-limit');

// Example: limit moderation endpoint to 30 requests per 15 minutes per IP
const moderationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many moderation requests, try again later.' }
});

module.exports = { moderationLimiter };
