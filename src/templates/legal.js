const { renderPage, BRAND } = require('./layout');

function legalShell({ title, description, keywords, canonicalUrl, baseUrl, user, activePath, heading, lastUpdated, contentHtml }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: canonicalUrl,
    dateModified: '2026-12-23',
    publisher: {
      '@type': 'Person',
      name: BRAND.name,
      url: baseUrl
    }
  };

  const body = `
  <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <nav aria-label="Breadcrumb" class="text-xs font-mono text-slate-500 dark:text-zinc-400 mb-6 flex items-center gap-2">
      <a href="/" class="hover:text-brand-600 dark:hover:text-brand-400">Home</a>
      <span>/</span>
      <span class="text-slate-800 dark:text-zinc-200">${heading}</span>
    </nav>
    <article class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 p-6 sm:p-10 shadow-sm">
      <p class="font-mono text-xs uppercase tracking-widest text-brand-600 dark:text-brand-400 mb-2">Legal &amp; Compliance</p>
      <h1 class="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">${heading}</h1>
      <p class="text-xs text-slate-500 dark:text-zinc-400 mt-2 pb-6 border-b border-slate-200 dark:border-zinc-800">Last updated: ${lastUpdated} &bull; Effective Policy Version 1.0</p>
      <div class="blog-prose text-slate-700 dark:text-zinc-300 mt-6">
        ${contentHtml}
      </div>
    </article>
  </section>`;

  return renderPage({
    title,
    description,
    keywords,
    canonicalUrl,
    baseUrl,
    jsonLd,
    user,
    activePath,
    body
  });
}

function renderTermsPage({ baseUrl, user }) {
  return legalShell({
    title: 'Terms and Conditions | Vanya Gupta',
    description: 'Terms and conditions governing use of Vanya Gupta’s personal brand website, technical blog, user accounts, and portfolio resources.',
    keywords: 'Vanya Gupta terms and conditions, website terms of use, portfolio legal notice',
    canonicalUrl: `${baseUrl}/terms`,
    baseUrl,
    user,
    activePath: '/terms',
    heading: 'Terms and Conditions',
    lastUpdated: 'December 23, 2026',
    contentHtml: `
      <p>Welcome to <strong>Vanya Gupta’s Personal Brand Website</strong>. By accessing or using this website, reading published blog posts, submitting a contact inquiry, or registering a user account, you agree to be bound by these Terms and Conditions.</p>
      <h2>1. Acceptable Use</h2>
      <p>You agree to use this website lawfully and respectfully. You must not attempt to probe, bypass authentication controls, scrape private endpoints, inject malicious scripts, or submit spam through the contact form.</p>
      <h2>2. Intellectual Property</h2>
      <p>Unless explicitly marked as open-source (for example, code snippets linked to GitHub repositories), all original branding, SVG logo artwork, written blog posts, UI designs, and portfolio summaries are the intellectual property of <strong>Vanya Gupta</strong>.</p>
      <h2>3. User Accounts &amp; Authentication</h2>
      <p>When creating an account (either directly via email/password or via OAuth 2.0), you are responsible for keeping your credentials confidential and providing accurate contact details. Accounts that abuse the platform may be suspended or removed by the site administrator.</p>
      <h2>4. Project Demos &amp; Educational Content</h2>
      <p>Technical articles, code examples, and project previews (including AI/ML demos such as MediScan AI) are provided strictly for <strong>educational and portfolio demonstration purposes</strong> and do not constitute medical, legal, or production-guaranteed advice.</p>
      <h2>5. Limitation of Liability</h2>
      <p>This website is provided “as is” without warranties of any kind. Vanya Gupta shall not be liable for any indirect or consequential damages arising from reliance on blog tutorials or external links.</p>
      <h2>6. Contact</h2>
      <p>Questions about these Terms may be directed to <a class="text-brand-600 dark:text-brand-400 underline" href="mailto:${BRAND.email}">${BRAND.email}</a>.</p>
    `
  });
}

function renderPrivacyPage({ baseUrl, user }) {
  return legalShell({
    title: 'Privacy Policy | Vanya Gupta',
    description: 'Learn how Vanya Gupta collects, hashes, stores, and protects personal data including account credentials, contact inquiries, OAuth 2.0 profiles, and cookie consent records.',
    keywords: 'Vanya Gupta privacy policy, data protection, SHA-1 password storage, OAuth 2.0 privacy',
    canonicalUrl: `${baseUrl}/privacy`,
    baseUrl,
    user,
    activePath: '/privacy',
    heading: 'Privacy Policy',
    lastUpdated: 'December 23, 2026',
    contentHtml: `
      <p>Your privacy matters. This Privacy Policy explains what information is collected on Vanya Gupta’s website, why it is collected, how it is stored in SQLite, and how you can exercise full control over your personal data.</p>
      <h2>1. Information We Collect</h2>
      <ul>
        <li><strong>Account Registration Data:</strong> Full name, email address, contact number, postal address, and password (hashed using <strong>SHA-1</strong> before storage in SQLite per project specification).</li>
        <li><strong>OAuth 2.0 Sign-In Data:</strong> When signing in with Google or GitHub OAuth 2.0, we receive only basic profile attributes (name, email, provider ID, optional avatar).</li>
        <li><strong>Contact Inquiries:</strong> Name, email address, and message submitted through the contact form.</li>
        <li><strong>Cookie Consent Audit Logs:</strong> An anonymous consent ID, chosen preference toggles, policy version, and timestamp.</li>
      </ul>
      <h2>2. How We Use Your Data</h2>
      <p>Data is used solely to authenticate your session, respond to contact inquiries, save blog bookmarks, manage GDPR consent audit trails, and administer the website.</p>
      <h2>3. Data Sharing &amp; Storage</h2>
      <p>We <strong>never sell or rent</strong> your personal information to third-party advertisers. All application records are stored locally in the application’s SQLite database.</p>
      <h2>4. Your Rights (Access, Portability &amp; Deletion)</h2>
      <p>Signed-in users can view, edit, export their full data profile as JSON, or permanently delete their account directly from the <a class="text-brand-600 dark:text-brand-400 underline" href="/dashboard">User Dashboard</a>.</p>
      <h2>5. Contact Data Controller</h2>
      <p>For any privacy requests, email <a class="text-brand-600 dark:text-brand-400 underline" href="mailto:${BRAND.email}">${BRAND.email}</a>.</p>
    `
  });
}

function renderCookiesPage({ baseUrl, user }) {
  return legalShell({
    title: 'Cookie Policy | Vanya Gupta',
    description: 'Detailed Cookie Policy explaining strictly necessary, preference, and analytics cookies used on Vanya Gupta’s portfolio website and how to manage consent.',
    keywords: 'cookie policy, GDPR cookie banner, session cookies, localStorage preferences',
    canonicalUrl: `${baseUrl}/cookies`,
    baseUrl,
    user,
    activePath: '/cookies',
    heading: 'Cookie Policy',
    lastUpdated: 'December 23, 2026',
    contentHtml: `
      <p>This website uses cookies and browser <code>localStorage</code> to keep your session secure, remember your theme preference, and respect your privacy choices.</p>
      <h2>Types of Cookies We Use</h2>
      <table>
        <thead>
          <tr><th>Category</th><th>Cookie / Key</th><th>Purpose</th><th>Duration</th></tr>
        </thead>
        <tbody>
          <tr><td>Strictly Necessary</td><td><code>vg_session</code></td><td>Signed HTTP-only session token for authentication</td><td>7 days</td></tr>
          <tr><td>Strictly Necessary</td><td><code>vg_oauth_state</code></td><td>CSRF state verification during OAuth 2.0 flow</td><td>10 minutes</td></tr>
          <tr><td>Strictly Necessary</td><td><code>vg_cookie_consent</code></td><td>Stores your GDPR cookie consent preferences</td><td>12 months</td></tr>
          <tr><td>Preferences</td><td><code>vg_theme</code></td><td>Remembers light or dark mode selection</td><td>Persistent</td></tr>
          <tr><td>Analytics (Optional)</td><td>First-party views</td><td>Anonymous blog post view counter</td><td>Session</td></tr>
        </tbody>
      </table>
      <h2>Manage Your Preferences Anytime</h2>
      <p>You can update or withdraw your consent at any time by clicking <button type="button" data-open-cookie-prefs class="font-semibold underline text-brand-600 dark:text-brand-400">Open Cookie Preferences</button> or using the link in the site footer.</p>
    `
  });
}

function renderGdprPage({ baseUrl, user }) {
  return legalShell({
    title: 'GDPR Compliance | Vanya Gupta',
    description: 'GDPR compliance overview covering data controller details, lawful basis, Article 15–22 user rights, JSON data export, and right to erasure.',
    keywords: 'GDPR compliance, right to erasure, data portability export, EU privacy rights, Vanya Gupta',
    canonicalUrl: `${baseUrl}/gdpr`,
    baseUrl,
    user,
    activePath: '/gdpr',
    heading: 'GDPR Compliance',
    lastUpdated: 'December 23, 2026',
    contentHtml: `
      <p>We align our data handling practices with the <strong>General Data Protection Regulation (EU) 2016/679 (GDPR)</strong> and modern privacy-by-design standards.</p>
      <h2>Lawful Basis for Processing</h2>
      <ul>
        <li><strong>Consent (Art. 6(1)(a)):</strong> Optional preference/analytics cookies are activated only after explicit opt-in through our cookie consent banner.</li>
        <li><strong>Contract / Legitimate Interest (Art. 6(1)(b) &amp; (f)):</strong> Account authentication, session security, and responding to direct contact inquiries.</li>
      </ul>
      <h2>Your Rights Under GDPR</h2>
      <ul>
        <li><strong>Right of Access (Art. 15):</strong> View every personal field stored about you in your dashboard.</li>
        <li><strong>Right to Rectification (Art. 16):</strong> Update your name, contact number, and address anytime.</li>
        <li><strong>Right to Erasure (Art. 17):</strong> Permanently delete your account and associated records with one click.</li>
        <li><strong>Right to Data Portability (Art. 20):</strong> Download a machine-readable JSON copy of your profile, contact messages, and bookmarked articles.</li>
        <li><strong>Right to Withdraw Consent (Art. 7(3)):</strong> Adjust cookie permissions anytime via the footer preferences link.</li>
      </ul>
      <div class="not-prose mt-6 p-5 rounded-2xl border border-brand-200 dark:border-brand-900 bg-brand-50/70 dark:bg-brand-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p class="font-display font-semibold text-sm text-slate-900 dark:text-white">Exercise Your GDPR Rights Now</p>
          <p class="text-xs text-slate-600 dark:text-zinc-400 mt-1">${user ? 'Export your stored data JSON or manage deletion in your dashboard.' : 'Sign in to export your personal data JSON or delete your account.'}</p>
        </div>
        <div class="flex flex-wrap gap-2">
          ${user
            ? `<a href="/api/user/export" class="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white hover:bg-brand-700 transition">Export My Data (JSON)</a>
               <a href="/dashboard#privacy" class="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-900 transition">Manage Account</a>`
            : `<a href="/login?next=/dashboard" class="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white hover:bg-brand-700 transition">Sign In to Access Data</a>`}
          <button type="button" data-open-cookie-prefs class="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-900 transition">Cookie Settings</button>
        </div>
      </div>
      <h2>Data Protection Contact</h2>
      <p>To submit an offline GDPR request, contact <a class="text-brand-600 dark:text-brand-400 underline" href="mailto:${BRAND.email}">${BRAND.email}</a>. We respond within 30 days.</p>
    `
  });
}

module.exports = { renderTermsPage, renderPrivacyPage, renderCookiesPage, renderGdprPage };
