const crypto = require('crypto');
const { queryOne, run } = require('./db');

const SESSION_COOKIE_NAME = 'vg_session';
const SESSION_DAYS = 7;

function getSessionSecret() {
  return process.env.SESSION_SECRET || 'vanya-gupta-portfolio-dev-secret-change-me';
}

function signToken(rawToken) {
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(rawToken).digest('hex');
  return `${rawToken}.${sig}`;
}

function verifySignedToken(signedValue) {
  if (!signedValue || typeof signedValue !== 'string') return null;
  const idx = signedValue.lastIndexOf('.');
  if (idx === -1) return null;
  const rawToken = signedValue.slice(0, idx);
  const sig = signedValue.slice(idx + 1);
  const expected = crypto.createHmac('sha256', getSessionSecret()).update(rawToken).digest('hex');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  return rawToken;
}

function createSession(res, userId) {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
  run(
    'INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)',
    [rawToken, userId, expiresAt]
  );
  const isProd = process.env.NODE_ENV === 'production';
  res.cookie(SESSION_COOKIE_NAME, signToken(rawToken), {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProd && Boolean(process.env.FORCE_SECURE_COOKIE),
    maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000,
    path: '/'
  });
  return rawToken;
}

function destroySession(req, res) {
  const signed = req.cookies ? req.cookies[SESSION_COOKIE_NAME] : null;
  const rawToken = verifySignedToken(signed);
  if (rawToken) {
    run('DELETE FROM sessions WHERE token = ?', [rawToken]);
  }
  res.clearCookie(SESSION_COOKIE_NAME, { path: '/' });
}

function attachUser(req, _res, next) {
  req.user = null;
  const signed = req.cookies ? req.cookies[SESSION_COOKIE_NAME] : null;
  const rawToken = verifySignedToken(signed);
  if (!rawToken) return next();

  const row = queryOne(
    `SELECT u.id, u.name, u.email, u.contact, u.address, u.role, u.oauth_provider, u.avatar_url, u.created_at, s.expires_at
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.token = ?`,
    [rawToken]
  );

  if (!row) return next();
  if (new Date(row.expires_at).getTime() < Date.now()) {
    run('DELETE FROM sessions WHERE token = ?', [rawToken]);
    return next();
  }
  delete row.expires_at;
  req.user = row;
  next();
}

function requireAuth(req, res, next) {
  if (!req.user) {
    if (req.path.startsWith('/api/')) {
      return res.status(401).json({ error: 'Authentication required. Please log in.' });
    }
    return res.redirect('/login?next=' + encodeURIComponent(req.originalUrl));
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user) {
    if (req.path.startsWith('/api/')) {
      return res.status(401).json({ error: 'Admin authentication required.' });
    }
    return res.redirect('/login?next=/admin');
  }
  if (req.user.role !== 'admin') {
    if (req.path.startsWith('/api/')) {
      return res.status(403).json({ error: 'Forbidden: Admin access required.' });
    }
    return res.status(403).redirect('/dashboard');
  }
  next();
}

module.exports = {
  SESSION_COOKIE_NAME,
  createSession,
  destroySession,
  attachUser,
  requireAuth,
  requireAdmin
};
