const fs = require('fs');
const path = require('path');
const initSqlJs = require('sql.js');
const { sha1Hash } = require('./utils');
const { seedBlogs, seedProjects } = require('./seed');

const DB_PATH = path.resolve(process.env.DB_PATH || path.join(__dirname, '..', 'data', 'vanya_portfolio.sqlite'));

let db = null;
let saveQueue = false;

function persistDatabase() {
  if (!db) return;
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const data = db.export();
  const buffer = Buffer.from(data);
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, buffer);
  fs.renameSync(tmpPath, DB_PATH);
}

function queryAll(sql, params = []) {
  const stmt = db.prepare(sql);
  try {
    stmt.bind(params);
    const rows = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    return rows;
  } finally {
    stmt.free();
  }
}

function queryOne(sql, params = []) {
  const rows = queryAll(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

function run(sql, params = [], persist = true) {
  db.run(sql, params);
  const lastIdRow = queryOne('SELECT last_insert_rowid() AS id');
  const changesRow = queryOne('SELECT changes() AS changes');
  if (persist) persistDatabase();
  return {
    lastInsertRowid: lastIdRow ? Number(lastIdRow.id) : 0,
    changes: changesRow ? Number(changesRow.changes) : 0
  };
}

function initSchema() {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      contact TEXT DEFAULT '',
      address TEXT DEFAULT '',
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      oauth_provider TEXT NOT NULL DEFAULT 'local',
      oauth_id TEXT DEFAULT '',
      avatar_url TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      meta_title TEXT NOT NULL,
      meta_description TEXT NOT NULL,
      keywords TEXT NOT NULL,
      category TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content_html TEXT NOT NULL,
      author_name TEXT NOT NULL DEFAULT 'Vanya Gupta',
      read_time INTEGER NOT NULL DEFAULT 6,
      published INTEGER NOT NULL DEFAULT 1,
      featured INTEGER NOT NULL DEFAULT 0,
      views INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      tech_stack TEXT NOT NULL,
      live_url TEXT DEFAULT '',
      repo_url TEXT DEFAULT '',
      preview_theme TEXT NOT NULL DEFAULT 'ai',
      badge TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      blog_id INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, blog_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (blog_id) REFERENCES blogs(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS cookie_consents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      consent_id TEXT NOT NULL,
      necessary INTEGER NOT NULL DEFAULT 1,
      preferences INTEGER NOT NULL DEFAULT 0,
      analytics INTEGER NOT NULL DEFAULT 0,
      policy_version TEXT NOT NULL DEFAULT '1.0',
      user_agent TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

function seedDefaults() {
  // Always ensure default Admin account exists (admin@gmail.com / admin@123)
  const adminEmail = 'admin@gmail.com';
  const adminPassHash = sha1Hash('admin@123');
  const existingAdmin = queryOne('SELECT id, role FROM users WHERE lower(email) = lower(?)', [adminEmail]);
  if (!existingAdmin) {
    run(
      `INSERT INTO users (name, email, contact, address, password_hash, role, oauth_provider)
       VALUES (?, ?, ?, ?, ?, 'admin', 'local')`,
      ['Vanya Gupta (Admin)', adminEmail, '+91 98765 43210', 'New Delhi, India', adminPassHash],
      false
    );
  } else if (existingAdmin.role !== 'admin') {
    run('UPDATE users SET role = ? WHERE id = ?', ['admin', existingAdmin.id], false);
  }

  // Seed sample blog posts if none exist
  const blogCountRow = queryOne('SELECT COUNT(*) AS count FROM blogs');
  if (!blogCountRow || Number(blogCountRow.count) === 0) {
    for (const b of seedBlogs) {
      run(
        `INSERT INTO blogs
          (slug, title, meta_title, meta_description, keywords, category, excerpt, content_html, author_name, read_time, published, featured, views, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)`,
        [
          b.slug,
          b.title,
          b.meta_title,
          b.meta_description,
          b.keywords,
          b.category,
          b.excerpt,
          b.content_html,
          'Vanya Gupta',
          b.read_time,
          b.featured ? 1 : 0,
          b.views || 0,
          b.created_at,
          b.created_at
        ],
        false
      );
    }
  }

  // Seed projects if none exist
  const projectCountRow = queryOne('SELECT COUNT(*) AS count FROM projects');
  if (!projectCountRow || Number(projectCountRow.count) === 0) {
    for (const p of seedProjects) {
      run(
        `INSERT INTO projects (slug, title, summary, tech_stack, live_url, repo_url, preview_theme, badge, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [p.slug, p.title, p.summary, JSON.stringify(p.tech_stack), p.live_url, p.repo_url, p.preview_theme, p.badge, p.sort_order],
        false
      );
    }
  }

  // Seed one welcome contact message if contacts table is empty
  const contactCount = queryOne('SELECT COUNT(*) AS count FROM contacts');
  if (!contactCount || Number(contactCount.count) === 0) {
    run(
      `INSERT INTO contacts (name, email, message, status)
       VALUES (?, ?, ?, 'new')`,
      [
        'Aarav Sharma',
        'aarav.sharma@example.com',
        'Hi Vanya! Loved your Smart India Hackathon write-up and the MediScan AI project. Would love to connect about an open-source collaboration!'
      ],
      false
    );
  }

  // Clean expired sessions
  run(`DELETE FROM sessions WHERE datetime(expires_at) < datetime('now')`, [], false);

  persistDatabase();
}

async function initDatabase() {
  if (db) return db;
  const SQL = await initSqlJs();
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }
  db.run('PRAGMA foreign_keys = ON;');
  initSchema();
  seedDefaults();
  return db;
}

function getDbPath() {
  return DB_PATH;
}

module.exports = {
  initDatabase,
  queryAll,
  queryOne,
  run,
  persistDatabase,
  getDbPath
};
