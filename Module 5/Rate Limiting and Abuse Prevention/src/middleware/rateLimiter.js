'use strict';

const rateLimit = require('express-rate-limit');

// For multiple instances, configure rate-limit-redis as the store so every
// instance reads and updates the same counters. The default in-memory store is
// local to each process, so a load balancer can spread attempts across instances
// and effectively multiply the allowed limit.
module.exports = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
});
