const { renderPage } = require('./layout');
const { escapeHtml, formatDate } = require('../utils');

const OAUTH_ICONS = {
  google: `<svg class="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.2-1.4 3.6-5.5 3.6-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.1 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12s4.4 9.8 9.8 9.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.6H12Z"/></svg>`,
  github: `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.06.78 2.13v3.16c0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`
};

function renderLoginPage({ baseUrl, user, next = '/dashboard', error = '' }) {
  const body = `
  <section class="max-w-md mx-auto px-4 sm:px-6 py-16">
    <div class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-7 sm:p-8 shadow-xl">
      <div class="text-center mb-6">
        <p class="font-mono text-[11px] uppercase tracking-widest text-brand-600 dark:text-brand-400 font-semibold">Secure Access</p>
        <h1 class="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">Sign In</h1>
        <p class="text-xs text-slate-500 dark:text-zinc-400 mt-1.5">Access your dashboard, bookmarks, or admin workspace.</p>
      </div>

      <!-- OAuth 2.0 Buttons -->
      <div class="grid grid-cols-2 gap-3 mb-5">
        <a href="/auth/google?next=${encodeURIComponent(next)}" class="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 text-xs font-semibold hover:border-brand-500 hover:bg-slate-50 dark:hover:bg-zinc-900 transition">
          ${OAUTH_ICONS.google}
          <span>Google</span>
        </a>
        <a href="/auth/github?next=${encodeURIComponent(next)}" class="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 text-xs font-semibold hover:border-brand-500 hover:bg-slate-50 dark:hover:bg-zinc-900 transition">
          ${OAUTH_ICONS.github}
          <span>GitHub</span>
        </a>
      </div>

      <div class="relative flex items-center my-5">
        <div class="flex-1 border-t border-slate-200 dark:border-zinc-800"></div>
        <span class="px-3 text-[11px] font-mono uppercase text-slate-400">or email &amp; password</span>
        <div class="flex-1 border-t border-slate-200 dark:border-zinc-800"></div>
      </div>

      ${error ? `<div class="mb-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs px-4 py-2.5">${escapeHtml(error)}</div>` : ''}

      <form id="login-form" class="space-y-4">
        <input type="hidden" name="next" value="${escapeHtml(next)}" />
        <div>
          <label for="login-email" class="block text-xs font-semibold mb-1.5">Email Address</label>
          <input id="login-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
        </div>
        <div>
          <label for="login-password" class="block text-xs font-semibold mb-1.5">Password</label>
          <input id="login-password" name="password" type="password" required autocomplete="current-password" placeholder="Enter your password" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
        </div>
        <div id="login-feedback" class="hidden text-xs font-medium rounded-xl px-4 py-2.5"></div>
        <button type="submit" class="btn-primary w-full py-3 rounded-xl text-sm font-semibold">Sign In</button>
      </form>

      <p class="mt-6 text-center text-xs text-slate-500 dark:text-zinc-400">
        New here? <a href="/register" class="font-semibold text-brand-600 dark:text-brand-400 hover:underline">Create an account</a>
      </p>
      <p class="mt-3 text-center text-[10px] font-mono text-slate-400 dark:text-zinc-500">
        Passwords are stored as SHA-1 hashes in SQLite &bull; OAuth 2.0 ready
      </p>
    </div>
  </section>`;

  return renderPage({
    title: 'Sign In | Vanya Gupta',
    description: 'Sign in with Email & Password or OAuth 2.0 (Google / GitHub) to access your Vanya Gupta account dashboard.',
    keywords: 'login, sign in, OAuth 2.0, Vanya Gupta',
    canonicalUrl: `${baseUrl}/login`,
    baseUrl,
    robots: 'noindex, follow',
    user,
    activePath: '/login',
    body
  });
}

function renderRegisterPage({ baseUrl, user }) {
  const body = `
  <section class="max-w-lg mx-auto px-4 sm:px-6 py-14">
    <div class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-7 sm:p-8 shadow-xl">
      <div class="text-center mb-6">
        <p class="font-mono text-[11px] uppercase tracking-widest text-brand-600 dark:text-brand-400 font-semibold">Create Account</p>
        <h1 class="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">Join the Community</h1>
        <p class="text-xs text-slate-500 dark:text-zinc-400 mt-1.5">Bookmark guides, track messages, and manage GDPR data controls.</p>
      </div>

      <div class="grid grid-cols-2 gap-3 mb-5">
        <a href="/auth/google" class="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 text-xs font-semibold hover:border-brand-500 transition">
          ${OAUTH_ICONS.google}<span>Google OAuth</span>
        </a>
        <a href="/auth/github" class="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 text-xs font-semibold hover:border-brand-500 transition">
          ${OAUTH_ICONS.github}<span>GitHub OAuth</span>
        </a>
      </div>

      <div class="relative flex items-center my-5">
        <div class="flex-1 border-t border-slate-200 dark:border-zinc-800"></div>
        <span class="px-3 text-[11px] font-mono uppercase text-slate-400">or register manually</span>
        <div class="flex-1 border-t border-slate-200 dark:border-zinc-800"></div>
      </div>

      <form id="register-form" class="space-y-4">
        <div>
          <label for="reg-name" class="block text-xs font-semibold mb-1.5">Full Name</label>
          <input id="reg-name" name="name" type="text" required autocomplete="name" placeholder="e.g. Riya Verma" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div>
            <label for="reg-email" class="block text-xs font-semibold mb-1.5">Email Address</label>
            <input id="reg-email" name="email" type="email" required autocomplete="email" placeholder="riya@example.com" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label for="reg-contact" class="block text-xs font-semibold mb-1.5">Contact Number</label>
            <input id="reg-contact" name="contact" type="tel" required autocomplete="tel" placeholder="+91 98765 43210" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
        </div>
        <div>
          <label for="reg-address" class="block text-xs font-semibold mb-1.5">Address</label>
          <input id="reg-address" name="address" type="text" required autocomplete="street-address" placeholder="City, State, Country" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
        </div>
        <div>
          <label for="reg-password" class="block text-xs font-semibold mb-1.5">Password (stored as SHA-1 hash)</label>
          <input id="reg-password" name="password" type="password" minlength="6" required autocomplete="new-password" placeholder="Minimum 6 characters" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
        </div>
        <label class="flex items-start gap-2.5 text-xs text-slate-600 dark:text-zinc-400">
          <input type="checkbox" required class="mt-0.5 accent-indigo-600 rounded" />
          <span>I agree to the <a href="/terms" class="underline text-brand-600 dark:text-brand-400">Terms &amp; Conditions</a>, <a href="/privacy" class="underline text-brand-600 dark:text-brand-400">Privacy Policy</a>, and <a href="/gdpr" class="underline text-brand-600 dark:text-brand-400">GDPR notice</a>.</span>
        </label>
        <div id="register-feedback" class="hidden text-xs font-medium rounded-xl px-4 py-2.5"></div>
        <button type="submit" class="btn-primary w-full py-3 rounded-xl text-sm font-semibold">Create Account</button>
      </form>

      <p class="mt-6 text-center text-xs text-slate-500 dark:text-zinc-400">
        Already have an account? <a href="/login" class="font-semibold text-brand-600 dark:text-brand-400 hover:underline">Sign in</a>
      </p>
    </div>
  </section>`;

  return renderPage({
    title: 'Register | Vanya Gupta',
    description: 'Create a user account with Name, Email, Contact, Address, and SHA-1 secured password or OAuth 2.0.',
    keywords: 'register, create account, Vanya Gupta',
    canonicalUrl: `${baseUrl}/register`,
    baseUrl,
    robots: 'noindex, follow',
    user,
    activePath: '/register',
    body
  });
}

function renderDemoOAuthPage({ baseUrl, provider, state, next }) {
  const providerLabel = provider === 'github' ? 'GitHub' : 'Google';
  const body = `
  <section class="max-w-md mx-auto px-4 sm:px-6 py-16">
    <div class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-7 shadow-xl">
      <div class="flex items-center gap-2.5 mb-4">
        <span class="p-2 rounded-xl border border-slate-200 dark:border-zinc-800">${OAUTH_ICONS[provider] || OAUTH_ICONS.google}</span>
        <div>
          <p class="font-mono text-[10px] uppercase tracking-wider text-amber-600 dark:text-amber-400 font-semibold">OAuth 2.0 Authorization Sandbox</p>
          <h1 class="font-display font-bold text-lg">Continue with ${providerLabel}</h1>
        </div>
      </div>
      <p class="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed mb-5">
        Live ${providerLabel} Client ID/Secret environment variables are not configured in this instance, so you can complete the full <strong>OAuth 2.0 authorization code &rarr; state CSRF verification &rarr; callback &rarr; SQLite provisioning</strong> flow using a profile below.
      </p>
      <form action="/auth/${escapeHtml(provider)}/callback" method="GET" class="space-y-3.5">
        <input type="hidden" name="state" value="${escapeHtml(state)}" />
        <input type="hidden" name="code" value="demo_auth_code_${Date.now()}" />
        <input type="hidden" name="next" value="${escapeHtml(next)}" />
        <div>
          <label class="block text-xs font-semibold mb-1">Display Name</label>
          <input type="text" name="demo_name" required value="Demo ${providerLabel} User" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">${providerLabel} Email</label>
          <input type="email" name="demo_email" required value="demo.${escapeHtml(provider)}@example.com" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
        </div>
        <div class="pt-2 flex gap-2.5">
          <a href="/login" class="flex-1 text-center py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700">Cancel</a>
          <button type="submit" class="btn-primary flex-1 py-2.5 rounded-xl text-xs font-semibold">Authorize &amp; Sign In</button>
        </div>
      </form>
    </div>
  </section>`;

  return renderPage({
    title: `OAuth 2.0 Consent — ${providerLabel} | Vanya Gupta`,
    description: `OAuth 2.0 authorization flow for ${providerLabel}`,
    keywords: 'oauth 2.0',
    canonicalUrl: `${baseUrl}/auth/demo-oauth`,
    baseUrl,
    robots: 'noindex, nofollow',
    activePath: '/login',
    body
  });
}

function renderDashboardPage({ baseUrl, user, inquiries = [], bookmarks = [] }) {
  const body = `
  <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
      <div>
        <p class="font-mono text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 font-semibold">User Workspace</p>
        <h1 class="font-display font-bold text-3xl text-slate-900 dark:text-white mt-1">Welcome, ${escapeHtml(user.name)}</h1>
        <p class="text-xs text-slate-500 dark:text-zinc-400 mt-1">Auth Provider: <span class="font-mono uppercase">${escapeHtml(user.oauth_provider)}</span> &bull; Role: <span class="font-mono uppercase">${escapeHtml(user.role)}</span></p>
      </div>
      <div class="flex items-center gap-2.5">
        ${user.role === 'admin' ? `<a href="/admin" class="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white hover:bg-brand-700 transition">Open Admin Panel</a>` : ''}
        <button type="button" id="logout-btn" class="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700 hover:border-rose-500 hover:text-rose-600 transition">Sign Out</button>
      </div>
    </div>

    <div class="grid lg:grid-cols-12 gap-7">
      <!-- Profile Form -->
      <div class="lg:col-span-6 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-7">
        <h2 class="font-display font-bold text-lg mb-4">Profile Details</h2>
        <form id="profile-form" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold mb-1.5">Full Name</label>
            <input name="name" type="text" required value="${escapeHtml(user.name)}" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1.5">Email (Read-only)</label>
            <input type="email" disabled value="${escapeHtml(user.email)}" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-900/50 text-sm opacity-75" />
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1.5">Contact Number</label>
            <input name="contact" type="text" value="${escapeHtml(user.contact || '')}" placeholder="+91 ..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1.5">Address</label>
            <input name="address" type="text" value="${escapeHtml(user.address || '')}" placeholder="City, State, Country" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
          </div>
          <div id="profile-feedback" class="hidden text-xs font-medium rounded-xl px-4 py-2"></div>
          <button type="submit" class="btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold">Save Profile</button>
        </form>
      </div>

      <!-- Bookmarks & Inquiries -->
      <div class="lg:col-span-6 space-y-6">
        <div class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
          <h2 class="font-display font-bold text-lg mb-3">Bookmarked Articles (${bookmarks.length})</h2>
          ${
            bookmarks.length === 0
              ? `<p class="text-xs text-slate-500 dark:text-zinc-400">No bookmarks yet. Explore the <a href="/blog" class="underline text-brand-600">engineering blog</a> and save your favorites.</p>`
              : `<ul class="space-y-2.5">
                  ${bookmarks
                    .map(
                      (b) => `
                    <li class="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-zinc-800 hover:border-brand-400 transition">
                      <a href="/blog/${escapeHtml(b.slug)}" class="text-sm font-medium hover:text-brand-600 truncate">${escapeHtml(b.title)}</a>
                      <span class="font-mono text-[10px] text-slate-400 shrink-0">${escapeHtml(b.category)}</span>
                    </li>`
                    )
                    .join('')}
                </ul>`
          }
        </div>

        <div class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
          <h2 class="font-display font-bold text-lg mb-3">Your Contact Inquiries (${inquiries.length})</h2>
          ${
            inquiries.length === 0
              ? `<p class="text-xs text-slate-500 dark:text-zinc-400">You haven’t sent any messages yet.</p>`
              : `<ul class="space-y-2.5">
                  ${inquiries
                    .map(
                      (m) => `
                    <li class="p-3 rounded-xl border border-slate-200 dark:border-zinc-800 text-xs">
                      <div class="flex justify-between mb-1 font-mono text-slate-500">
                        <span>${escapeHtml(formatDate(m.created_at))}</span>
                        <span class="uppercase px-2 py-0.5 rounded-full bg-slate-100 dark:bg-zinc-900">${escapeHtml(m.status)}</span>
                      </div>
                      <p class="text-slate-700 dark:text-zinc-300">${escapeHtml(m.message)}</p>
                    </li>`
                    )
                    .join('')}
                </ul>`
          }
        </div>
      </div>
    </div>

    <!-- GDPR Privacy Controls -->
    <div id="privacy" class="mt-8 rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="font-display font-bold text-lg">GDPR Data &amp; Privacy Controls</h2>
        <p class="text-xs text-slate-600 dark:text-zinc-400 mt-1">Export a full machine-readable JSON copy of your records or permanently erase your account.</p>
      </div>
      <div class="flex flex-wrap gap-2.5">
        <a href="/api/user/export" class="px-4 py-2.5 rounded-xl text-xs font-semibold bg-brand-600 text-white hover:bg-brand-700 transition">Export My Data (JSON)</a>
        ${user.role !== 'admin' ? `<button type="button" id="delete-account-btn" class="px-4 py-2.5 rounded-xl text-xs font-semibold border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition">Delete My Account</button>` : ''}
      </div>
    </div>
  </section>`;

  return renderPage({
    title: 'User Dashboard | Vanya Gupta',
    description: 'Manage your profile, bookmarks, contact inquiries, and GDPR data exports.',
    keywords: 'user dashboard, gdpr export',
    canonicalUrl: `${baseUrl}/dashboard`,
    baseUrl,
    robots: 'noindex, nofollow',
    user,
    activePath: '/dashboard',
    body
  });
}

function renderAdminPage({ baseUrl, user, stats, users, contacts, blogs, consents }) {
  const body = `
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <p class="font-mono text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 font-semibold">Administrator Control Center</p>
        <h1 class="font-display font-bold text-3xl text-slate-900 dark:text-white mt-1">Admin Dashboard</h1>
      </div>
      <div class="flex items-center gap-2.5">
        <a href="/" class="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700 hover:border-brand-500 transition">View Live Site</a>
        <button type="button" id="logout-btn" class="px-4 py-2 rounded-xl text-xs font-semibold border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition">Sign Out</button>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5">
        <p class="font-mono text-[11px] uppercase text-slate-500">Registered Users</p>
        <p class="font-display font-bold text-3xl mt-1">${stats.users}</p>
      </div>
      <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5">
        <p class="font-mono text-[11px] uppercase text-slate-500">Contact Messages</p>
        <p class="font-display font-bold text-3xl mt-1">${stats.contacts}</p>
      </div>
      <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5">
        <p class="font-mono text-[11px] uppercase text-slate-500">Published Blogs</p>
        <p class="font-display font-bold text-3xl mt-1">${stats.blogs}</p>
      </div>
      <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5">
        <p class="font-mono text-[11px] uppercase text-slate-500">GDPR Consents</p>
        <p class="font-display font-bold text-3xl mt-1">${stats.consents}</p>
      </div>
    </div>

    <!-- Tab Buttons -->
    <div class="flex flex-wrap gap-2 mb-6" role="tablist">
      <button type="button" data-admin-tab="users" class="admin-tab-btn px-4 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white">Users (${users.length})</button>
      <button type="button" data-admin-tab="messages" class="admin-tab-btn px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700">Messages (${contacts.length})</button>
      <button type="button" data-admin-tab="blogs" class="admin-tab-btn px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700">Blogs CMS (${blogs.length})</button>
      <button type="button" data-admin-tab="consents" class="admin-tab-btn px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700">Cookie Audit (${consents.length})</button>
    </div>

    <!-- Users Panel -->
    <div data-admin-panel="users" class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 dark:bg-zinc-900/70 font-mono uppercase text-[10px] text-slate-500 border-b border-slate-200 dark:border-zinc-800">
            <tr>
              <th class="p-4">Name / Email</th>
              <th class="p-4">Contact</th>
              <th class="p-4">Address</th>
              <th class="p-4">Auth</th>
              <th class="p-4">SHA-1 Password Hash</th>
              <th class="p-4">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200/70 dark:divide-zinc-800/70">
            ${users
              .map(
                (u) => `
              <tr>
                <td class="p-4">
                  <p class="font-semibold text-slate-900 dark:text-white">${escapeHtml(u.name)} ${u.role === 'admin' ? '<span class="ml-1 font-mono text-[9px] px-1.5 py-0.5 rounded bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300">ADMIN</span>' : ''}</p>
                  <p class="text-slate-500">${escapeHtml(u.email)}</p>
                </td>
                <td class="p-4">${escapeHtml(u.contact || '—')}</td>
                <td class="p-4 max-w-[180px] truncate">${escapeHtml(u.address || '—')}</td>
                <td class="p-4 font-mono uppercase">${escapeHtml(u.oauth_provider)}</td>
                <td class="p-4 font-mono text-[10px] text-slate-500" title="${escapeHtml(u.password_hash)}">${escapeHtml(String(u.password_hash).slice(0, 14))}…</td>
                <td class="p-4">
                  ${u.role !== 'admin' ? `<button type="button" data-delete-user="${u.id}" class="text-rose-600 dark:text-rose-400 hover:underline font-semibold">Delete</button>` : '<span class="text-slate-400">Protected</span>'}
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Messages Panel -->
    <div data-admin-panel="messages" class="hidden rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 dark:bg-zinc-900/70 font-mono uppercase text-[10px] text-slate-500 border-b border-slate-200 dark:border-zinc-800">
            <tr>
              <th class="p-4">Sender</th>
              <th class="p-4">Message</th>
              <th class="p-4">Status</th>
              <th class="p-4">Date</th>
              <th class="p-4">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200/70 dark:divide-zinc-800/70">
            ${contacts
              .map(
                (m) => `
              <tr>
                <td class="p-4">
                  <p class="font-semibold">${escapeHtml(m.name)}</p>
                  <a href="mailto:${escapeHtml(m.email)}" class="text-brand-600 dark:text-brand-400 underline">${escapeHtml(m.email)}</a>
                </td>
                <td class="p-4 max-w-md">${escapeHtml(m.message)}</td>
                <td class="p-4 font-mono uppercase">${escapeHtml(m.status)}</td>
                <td class="p-4 whitespace-nowrap font-mono text-[11px] text-slate-500">${escapeHtml(formatDate(m.created_at))}</td>
                <td class="p-4 whitespace-nowrap space-x-2">
                  <button type="button" data-mark-contact="${m.id}" data-status="replied" class="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold">Mark Replied</button>
                  <button type="button" data-delete-contact="${m.id}" class="text-rose-600 dark:text-rose-400 hover:underline font-semibold">Delete</button>
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Blogs CMS Panel -->
    <div data-admin-panel="blogs" class="hidden space-y-6">
      <form id="admin-blog-form" class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 space-y-4">
        <h2 class="font-display font-bold text-lg">Publish New SEO Blog Post</h2>
        <div class="grid sm:grid-cols-2 gap-4">
          <input name="title" type="text" required placeholder="Blog Post Title" class="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
          <input name="category" type="text" required placeholder="Category (e.g. AI & ML, Web Dev)" class="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <input name="meta_title" type="text" placeholder="SEO Meta Title (optional)" class="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
          <input name="keywords" type="text" required placeholder="Comma-separated SEO keywords" class="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
        </div>
        <input name="excerpt" type="text" required placeholder="Short meta description / excerpt (120–160 chars)" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
        <textarea name="content_html" rows="5" required placeholder="Write HTML content (e.g. <h2>Heading</h2><p>Paragraph...</p>)" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-mono"></textarea>
        <div id="admin-blog-feedback" class="hidden text-xs font-medium rounded-xl px-4 py-2"></div>
        <button type="submit" class="btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold">Publish Blog Post</button>
      </form>

      <div class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 dark:bg-zinc-900/70 font-mono uppercase text-[10px] text-slate-500 border-b border-slate-200 dark:border-zinc-800">
              <tr>
                <th class="p-4">Title</th>
                <th class="p-4">Category</th>
                <th class="p-4">Views</th>
                <th class="p-4">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200/70 dark:divide-zinc-800/70">
              ${blogs
                .map(
                  (b) => `
                <tr>
                  <td class="p-4"><a href="/blog/${escapeHtml(b.slug)}" target="_blank" class="font-semibold hover:text-brand-600">${escapeHtml(b.title)}</a></td>
                  <td class="p-4">${escapeHtml(b.category)}</td>
                  <td class="p-4 font-mono">${Number(b.views || 0)}</td>
                  <td class="p-4"><button type="button" data-delete-blog="${b.id}" class="text-rose-600 dark:text-rose-400 hover:underline font-semibold">Delete</button></td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Cookie Consent Audit Panel -->
    <div data-admin-panel="consents" class="hidden rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 dark:bg-zinc-900/70 font-mono uppercase text-[10px] text-slate-500 border-b border-slate-200 dark:border-zinc-800">
            <tr>
              <th class="p-4">Consent ID</th>
              <th class="p-4">Necessary</th>
              <th class="p-4">Preferences</th>
              <th class="p-4">Analytics</th>
              <th class="p-4">Policy Ver</th>
              <th class="p-4">Timestamp</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200/70 dark:divide-zinc-800/70">
            ${consents.length === 0
              ? `<tr><td colspan="6" class="p-6 text-center text-slate-500">No cookie consent logs recorded yet.</td></tr>`
              : consents
                  .map(
                    (c) => `
                <tr>
                  <td class="p-4 font-mono text-[11px]">${escapeHtml(c.consent_id)}</td>
                  <td class="p-4">${c.necessary ? 'Yes' : 'No'}</td>
                  <td class="p-4">${c.preferences ? 'Yes' : 'No'}</td>
                  <td class="p-4">${c.analytics ? 'Yes' : 'No'}</td>
                  <td class="p-4 font-mono">v${escapeHtml(c.policy_version)}</td>
                  <td class="p-4 font-mono text-[11px] text-slate-500">${escapeHtml(c.created_at)}</td>
                </tr>`
                  )
                  .join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;

  return renderPage({
    title: 'Admin Dashboard | Vanya Gupta',
    description: 'Admin console for managing users, messages, SEO blogs, and GDPR cookie consent logs.',
    keywords: 'admin',
    canonicalUrl: `${baseUrl}/admin`,
    baseUrl,
    robots: 'noindex, nofollow',
    user,
    activePath: '/admin',
    body
  });
}

module.exports = {
  renderLoginPage,
  renderRegisterPage,
  renderDemoOAuthPage,
  renderDashboardPage,
  renderAdminPage
};
