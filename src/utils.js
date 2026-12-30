const crypto = require('crypto');

/**
 * Hash a password using SHA-1 (Secure Hash Algorithm 1).
 * Explicitly required by project specification for database storage.
 */
function sha1Hash(input) {
  return crypto.createHash('sha1').update(String(input)).digest('hex');
}

/**
 * Escape HTML special characters to prevent XSS in SSR templates.
 */
function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Escape XML special characters for sitemap.xml.
 */
function escapeXml(value) {
  return escapeHtml(value);
}

/**
 * Compute base URL dynamically from env or incoming request.
 */
function getBaseUrl(req) {
  if (process.env.APP_URL && process.env.APP_URL.trim() !== '') {
    return process.env.APP_URL.trim().replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http').split(',')[0].trim();
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000';
  return `${proto}://${host}`;
}

/**
 * Generate a URL-safe slug from a title.
 */
function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Estimate reading time in minutes from HTML or plain text.
 */
function estimateReadTime(html) {
  const plain = String(html || '').replace(/<[^>]+>/g, ' ');
  const words = plain.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 200));
}

/**
 * Format ISO date string into readable date like "Dec 18, 2026".
 */
function formatDate(dateStr) {
  const d = dateStr ? new Date(dateStr) : new Date();
  if (Number.isNaN(d.getTime())) return String(dateStr || '');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/**
 * Format date as YYYY-MM-DD for sitemap and schema.org.
 */
function toIsoDate(dateStr) {
  const d = dateStr ? new Date(dateStr) : new Date();
  if (Number.isNaN(d.getTime())) return new Date().toISOString().split('T')[0];
  return d.toISOString().split('T')[0];
}

/**
 * Simple email validation.
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

/**
 * Safe JSON-LD serializer (escapes </script>).
 */
function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

/**
 * Simple in-memory rate limiter middleware factory.
 */
function createRateLimiter({ windowMs = 60_000, max = 30, message = 'Too many requests, please try again later.' } = {}) {
  const hits = new Map();
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits.entries()) {
      if (now > entry.resetAt) hits.delete(key);
    }
  }, windowMs).unref?.();

  return (req, res, next) => {
    const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').toString().split(',')[0].trim();
    const now = Date.now();
    const entry = hits.get(ip);
    if (!entry || now > entry.resetAt) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count > max) {
      return res.status(429).json({ error: message });
    }
    return next();
  };
}

module.exports = {
  sha1Hash,
  escapeHtml,
  escapeXml,
  getBaseUrl,
  slugify,
  estimateReadTime,
  formatDate,
  toIsoDate,
  isValidEmail,
  safeJsonLd,
  createRateLimiter
};
