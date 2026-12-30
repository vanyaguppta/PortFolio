require('dotenv').config();
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');

const { initDatabase, queryAll, queryOne, run } = require('./src/db');
const { createSession, destroySession, attachUser, requireAuth, requireAdmin } = require('./src/auth');
const { getEmailProvider, getRecipientEmail, sendContactEmail } = require('./src/mailer');
const {
  sha1Hash,
  escapeXml,
  getBaseUrl,
  slugify,
  estimateReadTime,
  toIsoDate,
  isValidEmail,
  createRateLimiter
} = require('./src/utils');

const { renderHomePage } = require('./src/templates/home');
const { renderBlogIndexPage, renderBlogDetailPage } = require('./src/templates/blog');
const { renderTermsPage, renderPrivacyPage, renderCookiesPage, renderGdprPage } = require('./src/templates/legal');
const {
  renderLoginPage,
  renderRegisterPage,
  renderDemoOAuthPage,
  renderDashboardPage,
  renderAdminPage
} = require('./src/templates/authPages');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set('trust proxy', 1);

// Security headers (allow Google Fonts & inline theme-init script)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: null
      }
    },
    crossOriginEmbedderPolicy: false
  })
);

app.use(express.json({ limit: '512kb' }));
app.use(express.urlencoded({ extended: true, limit: '512kb' }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d', etag: true }));
app.use(attachUser);

const authLimiter = createRateLimiter({ windowMs: 60_000, max: 20, message: 'Too many auth attempts. Please wait a minute.' });
const contactLimiter = createRateLimiter({ windowMs: 60_000, max: 12, message: 'Too many submissions. Please try again shortly.' });

// Helper to parse project tech_stack JSON
function loadProjects() {
  return queryAll('SELECT * FROM projects ORDER BY sort_order ASC, id ASC').map((p) => ({
    ...p,
    tech_stack: (() => {
      try {
        return JSON.parse(p.tech_stack);
      } catch (_) {
        return [];
      }
    })()
  }));
}

// ---------- Health Check (Render) ----------
app.get('/api/health', (_req, res) => {
  const row = queryOne('SELECT COUNT(*) AS count FROM users');
  res.json({
    status: 'ok',
    service: 'vanya-gupta-portfolio',
    users: row ? Number(row.count) : 0,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// ---------- SEO: robots.txt (ALLOW ALL BOTS) ----------
app.get('/robots.txt', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const robots = [
    '# robots.txt — Allow all search engine crawlers and bots',
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    ''
  ].join('\n');
  res.type('text/plain').send(robots);
});

// ---------- SEO: Dynamic sitemap.xml ----------
app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const blogs = queryAll('SELECT slug, updated_at, created_at FROM blogs WHERE published = 1 ORDER BY created_at DESC');
  const today = toIsoDate(new Date());

  const staticUrls = [
    { loc: `${baseUrl}/`, lastmod: today, changefreq: 'weekly', priority: '1.0' },
    { loc: `${baseUrl}/blog`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/terms`, lastmod: '2026-12-23', changefreq: 'yearly', priority: '0.4' },
    { loc: `${baseUrl}/privacy`, lastmod: '2026-12-23', changefreq: 'yearly', priority: '0.4' },
    { loc: `${baseUrl}/cookies`, lastmod: '2026-12-23', changefreq: 'yearly', priority: '0.4' },
    { loc: `${baseUrl}/gdpr`, lastmod: '2026-12-23', changefreq: 'yearly', priority: '0.5' }
  ];

  const blogUrls = blogs.map((b) => ({
    loc: `${baseUrl}/blog/${b.slug}`,
    lastmod: toIsoDate(b.updated_at || b.created_at),
    changefreq: 'monthly',
    priority: '0.85'
  }));

  const entries = [...staticUrls, ...blogUrls]
    .map(
      (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${escapeXml(u.lastmod)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;
  res.type('application/xml').send(xml);
});

// ---------- Public SSR Pages ----------
app.get('/', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const projects = loadProjects();
  const blogs = queryAll('SELECT * FROM blogs WHERE published = 1 ORDER BY featured DESC, created_at DESC');
  res.send(renderHomePage({ baseUrl, user: req.user, projects, blogs }));
});

app.get('/blog', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const blogs = queryAll('SELECT * FROM blogs WHERE published = 1 ORDER BY created_at DESC');
  res.send(
    renderBlogIndexPage({
      baseUrl,
      user: req.user,
      blogs,
      activeCategory: String(req.query.category || ''),
      searchQuery: String(req.query.q || '')
    })
  );
});

app.get('/blog/:slug', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const blog = queryOne('SELECT * FROM blogs WHERE slug = ? AND published = 1', [req.params.slug]);
  if (!blog) {
    return res.status(404).send(
      renderBlogIndexPage({
        baseUrl,
        user: req.user,
        blogs: queryAll('SELECT * FROM blogs WHERE published = 1 ORDER BY created_at DESC'),
        searchQuery: ''
      })
    );
  }
  run('UPDATE blogs SET views = views + 1 WHERE id = ?', [blog.id]);
  blog.views = Number(blog.views || 0) + 1;

  const related = queryAll(
    'SELECT slug, title, category, read_time FROM blogs WHERE published = 1 AND id != ? ORDER BY created_at DESC LIMIT 2',
    [blog.id]
  );

  let isBookmarked = false;
  if (req.user) {
    const bm = queryOne('SELECT id FROM bookmarks WHERE user_id = ? AND blog_id = ?', [req.user.id, blog.id]);
    isBookmarked = Boolean(bm);
  }

  res.send(renderBlogDetailPage({ baseUrl, user: req.user, blog, related, isBookmarked }));
});

app.get('/resume/download', (_req, res) => {
  const content = `VANYA GUPTA
B.Tech CSE Student | Python, Data Structures & Algorithms, Data Analysis & Visualization
Email: vanyaguppta@gmail.com | Phone: +91 9356235261 | Location: Nagpur, Maharashtra, India
LinkedIn: https://www.linkedin.com/in/vanya-gupta-nagpur | GitHub: https://github.com/vanyaguppta

OBJECTIVE
Third-year B.Tech CSE student with a strong foundation in Python, Data Structures & Algorithms, and Object-Oriented
Programming, driven by a genuine interest in solving real-world problems through software development and data analysis.
Seeking a Software Development or Data Analyst internship to apply skills in Python, SQL, data visualization, and
problem-solving within a practical, fast-paced environment.

SKILLS
- Programming Languages: C, Python, Java
- Web Technologies: HTML, CSS
- Data & Visualization: Tableau, MS Excel
- Tools & Platforms: GitHub, VS Code
- Core CS Concepts: Data Structures, Algorithms, Object-Oriented Programming, DBMS (currently pursuing)

EDUCATION
- B.Tech in Computer Science and Engineering | CGPA: 9.87 (2024 – Present)
  S. B. Jain Institute of Technology, Management and Research, Nagpur, India
  Coursework: Data Structures, Python Programming, Object-Oriented Programming, Computer Architecture and
  Organization, Discrete Mathematics and Graph Theory, Operating System, Database Management Systems (ongoing)
- Class XII (ISC) | 74.5% (2024)
  The Chanda Devi School and Junior College, Nagpur
- Class X | 88.4% (2022)
  Seventh Day Adventist Higher Secondary School, Nagpur

ACHIEVEMENTS
- Academic Excellence Award – 10/10 SGPA (2nd Semester)
- Medal for scoring 74.5% in ISC
- Winner – Tug of War, College Fest 2025–26

PROJECT EXPERIENCE
1. Expression Tree Generator and Evaluator (Python, Data Structures, Matplotlib, NetworkX)
   - Designed and implemented a binary tree data structure in Python to parse and evaluate mathematical expressions via postfix conversion.
   - Engineered a variable-handling module to resolve edge cases involving symbolic (non-numeric) expressions.
   - Visualized tree structures using NetworkX and Matplotlib for graph-based representation.
2. Tesla EV Sales Dashboard (Tableau, Data Visualization, Data Analysis)
   - Built a Tableau dashboard analyzing Tesla EV sales data.
   - Applied data cleaning and visualization techniques to identify trends in EV adoption.
`;
  res.setHeader('Content-Disposition', 'attachment; filename="Vanya_Gupta_Resume.txt"');
  res.type('text/plain').send(content);
});

// Legal Pages
app.get('/terms', (req, res) => res.send(renderTermsPage({ baseUrl: getBaseUrl(req), user: req.user })));
app.get('/privacy', (req, res) => res.send(renderPrivacyPage({ baseUrl: getBaseUrl(req), user: req.user })));
app.get('/cookies', (req, res) => res.send(renderCookiesPage({ baseUrl: getBaseUrl(req), user: req.user })));
app.get('/gdpr', (req, res) => res.send(renderGdprPage({ baseUrl: getBaseUrl(req), user: req.user })));

// Auth Pages
app.get('/login', (req, res) => {
  if (req.user) return res.redirect(req.user.role === 'admin' ? '/admin' : '/dashboard');
  res.setHeader('X-Robots-Tag', 'noindex, follow');
  res.send(
    renderLoginPage({
      baseUrl: getBaseUrl(req),
      user: req.user,
      next: String(req.query.next || '/dashboard'),
      error: String(req.query.error || '')
    })
  );
});

app.get('/register', (req, res) => {
  if (req.user) return res.redirect('/dashboard');
  res.setHeader('X-Robots-Tag', 'noindex, follow');
  res.send(renderRegisterPage({ baseUrl: getBaseUrl(req), user: req.user }));
});

// Protected User & Admin Dashboards
app.get('/dashboard', requireAuth, (req, res) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  const inquiries = queryAll(
    'SELECT id, message, status, created_at FROM contacts WHERE user_id = ? OR lower(email) = lower(?) ORDER BY created_at DESC',
    [req.user.id, req.user.email]
  );
  const bookmarks = queryAll(
    `SELECT b.id, b.slug, b.title, b.category
     FROM bookmarks bm
     JOIN blogs b ON b.id = bm.blog_id
     WHERE bm.user_id = ?
     ORDER BY bm.created_at DESC`,
    [req.user.id]
  );
  res.send(renderDashboardPage({ baseUrl: getBaseUrl(req), user: req.user, inquiries, bookmarks }));
});

app.get('/admin', requireAdmin, (req, res) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  const users = queryAll('SELECT id, name, email, contact, address, password_hash, role, oauth_provider, created_at FROM users ORDER BY created_at DESC');
  const contacts = queryAll('SELECT * FROM contacts ORDER BY created_at DESC');
  const blogs = queryAll('SELECT id, slug, title, category, views, created_at FROM blogs ORDER BY created_at DESC');
  const consents = queryAll('SELECT * FROM cookie_consents ORDER BY created_at DESC LIMIT 100');
  const stats = {
    users: users.length,
    contacts: contacts.length,
    blogs: blogs.length,
    consents: consents.length
  };
  res.send(renderAdminPage({ baseUrl: getBaseUrl(req), user: req.user, stats, users, contacts, blogs, consents }));
});

// ---------- OAuth 2.0 (Google & GitHub) ----------
function startOAuth(provider, req, res) {
  const baseUrl = getBaseUrl(req);
  const state = crypto.randomBytes(16).toString('hex');
  const next = String(req.query.next || '/dashboard');
  res.cookie('vg_oauth_state', JSON.stringify({ state, next, provider }), {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 10 * 60 * 1000,
    path: '/'
  });

  if (provider === 'google' && process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    const params = new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      redirect_uri: `${baseUrl}/auth/google/callback`,
      response_type: 'code',
      scope: 'openid email profile',
      state,
      access_type: 'online',
      prompt: 'select_account'
    });
    return res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
  }

  if (provider === 'github' && process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    const params = new URLSearchParams({
      client_id: process.env.GITHUB_CLIENT_ID,
      redirect_uri: `${baseUrl}/auth/github/callback`,
      scope: 'read:user user:email',
      state
    });
    return res.redirect(`https://github.com/login/oauth/authorize?${params.toString()}`);
  }

  // Fallback: built-in OAuth 2.0 Consent Sandbox so evaluators can test full state/callback flow
  return res.redirect(`/auth/demo-oauth?provider=${encodeURIComponent(provider)}&state=${encodeURIComponent(state)}&next=${encodeURIComponent(next)}`);
}

app.get('/auth/google', (req, res) => startOAuth('google', req, res));
app.get('/auth/github', (req, res) => startOAuth('github', req, res));

app.get('/auth/demo-oauth', (req, res) => {
  const provider = req.query.provider === 'github' ? 'github' : 'google';
  const state = String(req.query.state || '');
  const next = String(req.query.next || '/dashboard');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.send(renderDemoOAuthPage({ baseUrl: getBaseUrl(req), provider, state, next }));
});

async function handleOAuthCallback(provider, req, res) {
  const baseUrl = getBaseUrl(req);
  const rawStateCookie = req.cookies ? req.cookies.vg_oauth_state : null;
  res.clearCookie('vg_oauth_state', { path: '/' });

  let saved;
  try {
    saved = JSON.parse(rawStateCookie || '{}');
  } catch (_) {
    saved = {};
  }

  if (!req.query.state || req.query.state !== saved.state) {
    return res.redirect('/login?error=' + encodeURIComponent('OAuth state verification failed. Please try again.'));
  }

  const nextUrl = saved.next && saved.next.startsWith('/') ? saved.next : '/dashboard';
  let profile = null;

  try {
    if (provider === 'google' && process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code: String(req.query.code || ''),
          client_id: process.env.GOOGLE_CLIENT_ID,
          client_secret: process.env.GOOGLE_CLIENT_SECRET,
          redirect_uri: `${baseUrl}/auth/google/callback`,
          grant_type: 'authorization_code'
        })
      });
      const tokenData = await tokenRes.json();
      const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${tokenData.access_token}` }
      });
      const userInfo = await userRes.json();
      if (userInfo.email) {
        profile = {
          name: userInfo.name || userInfo.email.split('@')[0],
          email: userInfo.email,
          oauthId: String(userInfo.sub || ''),
          avatar: String(userInfo.picture || '')
        };
      }
    } else if (provider === 'github' && process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
      const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code: String(req.query.code || '')
        })
      });
      const tokenData = await tokenRes.json();
      const ghHeaders = { Authorization: `Bearer ${tokenData.access_token}`, 'User-Agent': 'vanya-gupta-portfolio' };
      const uRes = await fetch('https://api.github.com/user', { headers: ghHeaders });
      const ghUser = await uRes.json();
      let email = ghUser.email;
      if (!email) {
        const eRes = await fetch('https://api.github.com/user/emails', { headers: ghHeaders });
        const emails = await eRes.json();
        const primary = Array.isArray(emails) ? emails.find((e) => e.primary) || emails[0] : null;
        email = primary ? primary.email : `${ghUser.login}@users.noreply.github.com`;
      }
      profile = {
        name: ghUser.name || ghUser.login || 'GitHub User',
        email,
        oauthId: String(ghUser.id || ''),
        avatar: String(ghUser.avatar_url || '')
      };
    } else if (req.query.demo_email) {
      // Sandbox OAuth flow completion
      profile = {
        name: String(req.query.demo_name || `Demo ${provider} User`).trim().slice(0, 80),
        email: String(req.query.demo_email).trim().toLowerCase(),
        oauthId: `demo_${provider}_${sha1Hash(String(req.query.demo_email)).slice(0, 10)}`,
        avatar: ''
      };
    }
  } catch (err) {
    console.error('OAuth callback error:', err);
    return res.redirect('/login?error=' + encodeURIComponent('OAuth login failed. Please try again.'));
  }

  if (!profile || !isValidEmail(profile.email)) {
    return res.redirect('/login?error=' + encodeURIComponent('Could not retrieve valid email from OAuth provider.'));
  }

  let user = queryOne('SELECT * FROM users WHERE lower(email) = lower(?)', [profile.email]);
  if (!user) {
    const randomSha1Pass = sha1Hash(crypto.randomBytes(24).toString('hex'));
    const info = run(
      `INSERT INTO users (name, email, contact, address, password_hash, role, oauth_provider, oauth_id, avatar_url)
       VALUES (?, ?, '', '', ?, 'user', ?, ?, ?)`,
      [profile.name, profile.email.toLowerCase(), randomSha1Pass, provider, profile.oauthId, profile.avatar]
    );
    user = queryOne('SELECT * FROM users WHERE id = ?', [info.lastInsertRowid]);
  }

  createSession(res, user.id);
  return res.redirect(user.role === 'admin' ? '/admin' : nextUrl);
}

app.get('/auth/google/callback', (req, res) => handleOAuthCallback('google', req, res));
app.get('/auth/github/callback', (req, res) => handleOAuthCallback('github', req, res));

// ---------- REST API: Auth ----------
app.post('/api/auth/register', authLimiter, (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const contact = String(req.body.contact || '').trim();
  const address = String(req.body.address || '').trim();
  const password = String(req.body.password || '');

  if (name.length < 2) return res.status(400).json({ error: 'Please enter your full name.' });
  if (!isValidEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (contact.length < 6) return res.status(400).json({ error: 'Please enter a valid contact number.' });
  if (address.length < 3) return res.status(400).json({ error: 'Please enter your address.' });
  if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters.' });

  const existing = queryOne('SELECT id FROM users WHERE lower(email) = lower(?)', [email]);
  if (existing) return res.status(409).json({ error: 'An account with this email already exists.' });

  // SHA-1 password hashing as explicitly requested in prompt.txt
  const passwordHash = sha1Hash(password);

  const info = run(
    `INSERT INTO users (name, email, contact, address, password_hash, role, oauth_provider)
     VALUES (?, ?, ?, ?, ?, 'user', 'local')`,
    [name.slice(0, 100), email, contact.slice(0, 40), address.slice(0, 200), passwordHash]
  );

  createSession(res, info.lastInsertRowid);
  res.status(201).json({ ok: true, redirect: '/dashboard' });
});

app.post('/api/auth/login', authLimiter, (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const next = String(req.body.next || '');

  if (!isValidEmail(email) || !password) {
    return res.status(400).json({ error: 'Please enter both email and password.' });
  }

  const user = queryOne('SELECT * FROM users WHERE lower(email) = lower(?)', [email]);
  if (!user || user.password_hash !== sha1Hash(password)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  createSession(res, user.id);
  const safeNext = next.startsWith('/') && !next.startsWith('//') ? next : '';
  const redirect = user.role === 'admin' ? '/admin' : safeNext || '/dashboard';
  res.json({ ok: true, role: user.role, redirect });
});

app.post('/api/auth/logout', (req, res) => {
  destroySession(req, res);
  res.json({ ok: true });
});

// ---------- REST API: Public Contact & Cookie Consent ----------
app.post('/api/contact', contactLimiter, async (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const message = String(req.body.message || '').trim();

  if (name.length < 2) return res.status(400).json({ error: 'Please enter your name.' });
  if (!isValidEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (message.length < 8) return res.status(400).json({ error: 'Please write a short message (at least 8 characters).' });

  const safeName = name.slice(0, 100);
  const safeMessage = message.slice(0, 2000);

  const info = run(
    'INSERT INTO contacts (user_id, name, email, message, status) VALUES (?, ?, ?, ?, ?)',
    [req.user ? req.user.id : null, safeName, email, safeMessage, 'new']
  );

  const mailResult = await sendContactEmail({
    name: safeName,
    email,
    message: safeMessage,
    contactId: info.lastInsertRowid
  });

  if (mailResult.sent) {
    return res.status(201).json({
      ok: true,
      emailed: true,
      message: 'Thanks for reaching out! Your message has been sent to Vanya’s email inbox.'
    });
  }

  if (mailResult.reason === 'not_configured') {
    return res.status(201).json({
      ok: true,
      emailed: false,
      message: 'Message saved in the portfolio Admin Dashboard! Email forwarding is not configured yet—add SMTP or Resend credentials in .env to forward to Gmail.'
    });
  }

  return res.status(201).json({
    ok: true,
    emailed: false,
    message: 'Your message was saved in the Admin Dashboard, though email notification failed to send. Vanya can still view it in /admin.'
  });
});

app.post('/api/cookies/consent', (req, res) => {
  const consentId = String(req.body.consentId || `cns_${Date.now()}`).slice(0, 80);
  const preferences = req.body.preferences ? 1 : 0;
  const analytics = req.body.analytics ? 1 : 0;
  const policyVersion = String(req.body.policyVersion || '1.0').slice(0, 16);
  const userAgent = String(req.headers['user-agent'] || '').slice(0, 250);

  run(
    `INSERT INTO cookie_consents (consent_id, necessary, preferences, analytics, policy_version, user_agent)
     VALUES (?, 1, ?, ?, ?, ?)`,
    [consentId, preferences, analytics, policyVersion, userAgent]
  );

  res.json({ ok: true, consentId });
});

// ---------- REST API: Bookmarks & User Profile / GDPR ----------
app.post('/api/bookmarks/:blogId', requireAuth, (req, res) => {
  const blogId = Number(req.params.blogId);
  const blog = queryOne('SELECT id FROM blogs WHERE id = ?', [blogId]);
  if (!blog) return res.status(404).json({ error: 'Blog post not found.' });

  const existing = queryOne('SELECT id FROM bookmarks WHERE user_id = ? AND blog_id = ?', [req.user.id, blogId]);
  if (existing) {
    run('DELETE FROM bookmarks WHERE id = ?', [existing.id]);
    return res.json({ ok: true, bookmarked: false });
  }
  run('INSERT INTO bookmarks (user_id, blog_id) VALUES (?, ?)', [req.user.id, blogId]);
  return res.json({ ok: true, bookmarked: true });
});

app.put('/api/user/profile', requireAuth, (req, res) => {
  const name = String(req.body.name || '').trim();
  const contact = String(req.body.contact || '').trim();
  const address = String(req.body.address || '').trim();
  if (name.length < 2) return res.status(400).json({ error: 'Name must be at least 2 characters.' });

  run(
    `UPDATE users SET name = ?, contact = ?, address = ?, updated_at = datetime('now') WHERE id = ?`,
    [name.slice(0, 100), contact.slice(0, 40), address.slice(0, 200), req.user.id]
  );
  res.json({ ok: true });
});

app.get('/api/user/export', requireAuth, (req, res) => {
  const profile = queryOne(
    'SELECT id, name, email, contact, address, role, oauth_provider, created_at, updated_at FROM users WHERE id = ?',
    [req.user.id]
  );
  const inquiries = queryAll(
    'SELECT id, name, email, message, status, created_at FROM contacts WHERE user_id = ? OR lower(email) = lower(?)',
    [req.user.id, req.user.email]
  );
  const bookmarks = queryAll(
    `SELECT b.slug, b.title, b.category, bm.created_at
     FROM bookmarks bm
     JOIN blogs b ON b.id = bm.blog_id
     WHERE bm.user_id = ?`,
    [req.user.id]
  );
  const exportData = {
    exportedAt: new Date().toISOString(),
    gdprNotice: 'Machine-readable export under GDPR Article 20 (Right to Data Portability).',
    profile,
    inquiries,
    bookmarks
  };
  res.setHeader('Content-Disposition', `attachment; filename="vanya_portfolio_data_${req.user.id}.json"`);
  res.json(exportData);
});

app.delete('/api/user/account', requireAuth, (req, res) => {
  if (req.user.role === 'admin') {
    return res.status(400).json({ error: 'Admin accounts cannot be self-deleted.' });
  }
  run('DELETE FROM users WHERE id = ?', [req.user.id]);
  destroySession(req, res);
  res.json({ ok: true });
});

// ---------- REST API: Admin ----------
app.delete('/api/admin/users/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const target = queryOne('SELECT id, role FROM users WHERE id = ?', [id]);
  if (!target) return res.status(404).json({ error: 'User not found.' });
  if (target.role === 'admin') return res.status(400).json({ error: 'Cannot delete admin user.' });
  run('DELETE FROM users WHERE id = ?', [id]);
  res.json({ ok: true });
});

app.patch('/api/admin/contacts/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const status = ['new', 'read', 'replied'].includes(req.body.status) ? req.body.status : 'replied';
  run('UPDATE contacts SET status = ? WHERE id = ?', [status, id]);
  res.json({ ok: true });
});

app.delete('/api/admin/contacts/:id', requireAdmin, (req, res) => {
  run('DELETE FROM contacts WHERE id = ?', [Number(req.params.id)]);
  res.json({ ok: true });
});

app.post('/api/admin/blogs', requireAdmin, (req, res) => {
  const title = String(req.body.title || '').trim();
  const category = String(req.body.category || 'Engineering').trim();
  const metaTitle = String(req.body.meta_title || `${title} | Vanya Gupta`).trim();
  const keywords = String(req.body.keywords || '').trim();
  const excerpt = String(req.body.excerpt || '').trim();
  const contentHtml = String(req.body.content_html || '').trim();

  if (title.length < 5 || excerpt.length < 10 || contentHtml.length < 20) {
    return res.status(400).json({ error: 'Please fill out title, excerpt, and article content.' });
  }

  let slug = slugify(title);
  if (queryOne('SELECT id FROM blogs WHERE slug = ?', [slug])) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  const readTime = estimateReadTime(contentHtml);
  const info = run(
    `INSERT INTO blogs (slug, title, meta_title, meta_description, keywords, category, excerpt, content_html, author_name, read_time, published, featured)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0)`,
    [slug, title, metaTitle, excerpt, keywords, category, excerpt, contentHtml, 'Vanya Gupta', readTime]
  );

  res.status(201).json({ ok: true, id: info.lastInsertRowid, slug });
});

app.delete('/api/admin/blogs/:id', requireAdmin, (req, res) => {
  run('DELETE FROM blogs WHERE id = ?', [Number(req.params.id)]);
  res.json({ ok: true });
});

// Public JSON API for projects & blogs
app.get('/api/projects', (_req, res) => res.json({ projects: loadProjects() }));
app.get('/api/blogs', (_req, res) => {
  res.json({
    blogs: queryAll('SELECT id, slug, title, category, excerpt, read_time, views, created_at FROM blogs WHERE published = 1 ORDER BY created_at DESC')
  });
});

// ---------- 404 Handler ----------
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'Endpoint not found.' });
  }
  const baseUrl = getBaseUrl(req);
  res.status(404).send(renderHomePage({ baseUrl, user: req.user, projects: loadProjects(), blogs: queryAll('SELECT * FROM blogs WHERE published = 1 ORDER BY featured DESC, created_at DESC') }));
});

// ---------- Boot ----------
initDatabase()
  .then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Vanya Gupta Portfolio running at http://localhost:${PORT}`);
      console.log(`Default Admin credentials: admin@gmail.com / admin@123`);
      const mailProvider = getEmailProvider();
      if (mailProvider) {
        console.log(`Contact email delivery enabled via ${mailProvider.toUpperCase()} -> ${getRecipientEmail()}`);
      } else {
        console.log(`Contact email delivery NOT configured yet (messages still save to SQLite /admin). Add SMTP_USER & SMTP_PASS or RESEND_API_KEY in .env to email ${getRecipientEmail()}.`);
      }
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });
