const rateLimit = require('express-rate-limit');

const WINDOW_MS = 15 * 60 * 1000;
const MESSAGE = 'Too many failed login attempts. Please try again in 15 minutes.';

// Only failed attempts count (successful logins redirect with a 3xx and are
// skipped) — a whole center logs in from one office IP at clock-in time, so
// counting successes locked everyone out after the 10th person.

// Per account + IP: one person mistyping their password locks only
// themselves, not their colleagues on the same network.
const perAccountLimiter = rateLimit({
  windowMs: WINDOW_MS,
  limit: 10,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => `${req.ip}|${String((req.body && req.body.email) || '').trim().toLowerCase()}`,
  standardHeaders: true,
  legacyHeaders: false,
  message: MESSAGE,
});

// Per IP, looser: still stops one address guessing across many accounts.
const perIpLimiter = rateLimit({
  windowMs: WINDOW_MS,
  limit: 50,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: MESSAGE,
});

const loginLimiter = [perIpLimiter, perAccountLimiter];

module.exports = { loginLimiter };
