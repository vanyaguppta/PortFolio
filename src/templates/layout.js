const { escapeHtml, safeJsonLd } = require('../utils');

const BRAND = {
  name: 'Vanya Gupta',
  role: 'B.Tech CSE Student | Python, DSA, Data Analysis & Visualization',
  email: 'vanyaguppta@gmail.com',
  phone: '+91 9356235261',
  github: 'https://github.com/vanyaguppta',
  linkedin: 'https://www.linkedin.com/in/vanya-gupta-nagpur',
  leetcode: 'https://leetcode.com/u/vanyagupta/',
  roll: 'CS24058',
  location: 'Nagpur, Maharashtra, India'
};

const LOGO_MARK_SVG = `
<svg class="w-9 h-9 shrink-0 transition-transform duration-300 group-hover:scale-105" viewBox="0 0 64 64" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="navVgGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#3730a3"/>
      <stop offset="55%" stop-color="#4f46e5"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#navVgGrad)"/>
  <path d="M16 21L26.5 43L37 21" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M47 26.5C45.3 23.2 42.1 21.5 38.6 22C33.8 22.7 31 26.7 31.4 32.1C31.8 37.8 35.4 42.2 40.9 42.2C44.7 42.2 47.4 40.1 48 36.8V32.5H40.5" stroke="#E0E7FF" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="48" cy="19" r="3.2" fill="#34D399"/>
</svg>`;

const ICONS = {
  github: `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.06.78 2.13v3.16c0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
  linkedin: `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
  leetcode: `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>`,
  mail: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="m3 7 9 6 9-6"/></svg>`,
  sun: `<svg class="w-4 h-4 hidden dark:block" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`,
  moon: `<svg class="w-4 h-4 block dark:hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>`,
  menu: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  arrowUpRight: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M7 7h10v10"/></svg>`
};

function renderPage({
  title,
  description,
  keywords,
  canonicalUrl,
  baseUrl,
  ogType = 'website',
  ogImage,
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  jsonLd = [],
  user = null,
  activePath = '/',
  body = '',
  extraScripts = ''
}) {
  const imageUrl = ogImage || `${baseUrl}/images/og-preview.svg`;
  const isHome = activePath === '/';
  const sectionHref = (hash) => (isHome ? hash : `/${hash}`);
  const googleVerify = process.env.GOOGLE_SITE_VERIFICATION || '';
  const bingVerify = process.env.BING_SITE_VERIFICATION || '';

  const ldScripts = (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
    .filter(Boolean)
    .map((schema) => `<script type="application/ld+json">${safeJsonLd(schema)}</script>`)
    .join('\n  ');

  const navAuthLink = user
    ? user.role === 'admin'
      ? `<a href="/admin" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-600 text-white hover:bg-brand-700 transition">Admin Panel</a>`
      : `<a href="/dashboard" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-600 text-white hover:bg-brand-700 transition">Dashboard</a>`
    : `<a href="/login" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-slate-300 dark:border-zinc-700 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition">Sign In</a>`;

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="keywords" content="${escapeHtml(keywords)}" />
  <meta name="author" content="${escapeHtml(BRAND.name)}" />
  <meta name="robots" content="${escapeHtml(robots)}" />
  <meta name="googlebot" content="${escapeHtml(robots)}" />
  <meta name="bingbot" content="${escapeHtml(robots)}" />
  <meta name="theme-color" content="#4f46e5" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#09090b" media="(prefers-color-scheme: dark)" />
  ${googleVerify ? `<meta name="google-site-verification" content="${escapeHtml(googleVerify)}" />` : ''}
  ${bingVerify ? `<meta name="msvalidate.01" content="${escapeHtml(bingVerify)}" />` : ''}

  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" href="/favicon.svg" />
  <link rel="manifest" href="/manifest.webmanifest" />

  <!-- Open Graph / Social SEO -->
  <meta property="og:site_name" content="Vanya Gupta" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:type" content="${escapeHtml(ogType)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(imageUrl)}" />
  <meta property="og:image:alt" content="Vanya Gupta — B.Tech CSE Student | Python, DSA &amp; Data Analysis" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />

  <!-- Web Fonts (Graceful fallback if offline) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />

  <!-- Compiled Tailwind CSS -->
  <link rel="stylesheet" href="/css/tailwind.css" />

  <!-- Prevent theme flash on load -->
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('vg_theme');
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (saved === 'dark' || (!saved && prefersDark)) {
          document.documentElement.classList.add('dark');
        }
      } catch (e) {}
    })();
  </script>

  ${ldScripts}
</head>
<body class="font-sans antialiased min-h-screen flex flex-col selection:bg-brand-500/20">
  <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-brand-600 focus:text-white focus:font-semibold">
    Skip to main content
  </a>
  <div id="scroll-progress" aria-hidden="true"></div>

  <!-- Sticky Navbar -->
  <header class="sticky top-0 z-50 glass-nav">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="h-16 flex items-center justify-between gap-4">
        <!-- Brand Logo + Name -->
        <a href="/" class="group flex items-center gap-2.5 shrink-0" aria-label="Vanya Gupta Home">
          ${LOGO_MARK_SVG}
          <div class="leading-tight">
            <span class="block font-display font-bold text-base tracking-tight text-slate-900 dark:text-zinc-100">Vanya Gupta</span>
            <span class="hidden sm:block font-mono text-[10px] tracking-widest uppercase text-brand-600 dark:text-brand-400">CSE &amp; Data Analytics</span>
          </div>
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-zinc-300" aria-label="Primary navigation">
          <a href="${sectionHref('#projects')}" data-nav-section="projects" class="nav-link hover:text-slate-900 dark:hover:text-white transition">Projects</a>
          <a href="${sectionHref('#skills')}" data-nav-section="skills" class="nav-link hover:text-slate-900 dark:hover:text-white transition">Skills</a>
          <a href="${sectionHref('#experience')}" data-nav-section="experience" class="nav-link hover:text-slate-900 dark:hover:text-white transition">Experience</a>
          <a href="${sectionHref('#about')}" data-nav-section="about" class="nav-link hover:text-slate-900 dark:hover:text-white transition">About</a>
          <a href="/blog" class="nav-link ${activePath.startsWith('/blog') ? 'active text-slate-900 dark:text-white' : ''} hover:text-slate-900 dark:hover:text-white transition">Blog</a>
          <a href="${sectionHref('#contact')}" data-nav-section="contact" class="nav-link hover:text-slate-900 dark:hover:text-white transition">Contact</a>
        </nav>

        <!-- Actions -->
        <div class="flex items-center gap-2.5">
          <div class="hidden sm:block">${navAuthLink}</div>
          <button
            type="button"
            id="theme-toggle"
            class="p-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-slate-700 dark:text-zinc-200 hover:border-brand-500 transition"
            aria-label="Toggle light and dark theme"
            title="Toggle theme"
          >
            ${ICONS.sun}
            ${ICONS.moon}
          </button>
          <button
            type="button"
            id="mobile-menu-btn"
            class="md:hidden p-2 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-menu"
          >
            ${ICONS.menu}
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <div id="mobile-menu" class="hidden md:hidden border-t border-slate-200/70 dark:border-zinc-800/80 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-lg">
      <nav class="px-4 py-4 flex flex-col gap-2 text-sm font-medium" aria-label="Mobile navigation">
        <a href="${sectionHref('#projects')}" class="mobile-nav-link px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-900">Projects</a>
        <a href="${sectionHref('#skills')}" class="mobile-nav-link px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-900">Skills</a>
        <a href="${sectionHref('#experience')}" class="mobile-nav-link px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-900">Experience</a>
        <a href="${sectionHref('#about')}" class="mobile-nav-link px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-900">About</a>
        <a href="/blog" class="mobile-nav-link px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-900">Blog</a>
        <a href="${sectionHref('#contact')}" class="mobile-nav-link px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-900">Contact</a>
        <div class="pt-2 border-t border-slate-200 dark:border-zinc-800">
          ${user
      ? `<a href="${user.role === 'admin' ? '/admin' : '/dashboard'}" class="block text-center px-4 py-2.5 rounded-xl bg-brand-600 text-white font-semibold">${user.role === 'admin' ? 'Admin Panel' : 'My Dashboard'}</a>`
      : `<a href="/login" class="block text-center px-4 py-2.5 rounded-xl bg-brand-600 text-white font-semibold">Sign In / Register</a>`}
        </div>
      </nav>
    </div>
  </header>

  <main id="main-content" class="flex-1">
    ${body}
  </main>

  <!-- Minimal SEO & Legal Footer -->
  <footer class="border-t border-slate-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/70 mt-20 no-print">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <a href="/" class="inline-flex items-center gap-2.5 mb-3">
            ${LOGO_MARK_SVG}
            <span class="font-display font-bold text-lg text-slate-900 dark:text-white">Vanya Gupta</span>
          </a>
          <p class="text-sm text-slate-600 dark:text-zinc-400 max-w-md">
            B.Tech CSE student focused on Python, Data Structures &amp; Algorithms, software development, and data analysis &amp; visualization.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <a href="${BRAND.github}" target="_blank" rel="noopener noreferrer" aria-label="Vanya Gupta GitHub" class="p-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-500 transition">
            ${ICONS.github}
          </a>
          <a href="${BRAND.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="Vanya Gupta LinkedIn" class="p-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-500 transition">
            ${ICONS.linkedin}
          </a>
          <a href="${BRAND.leetcode}" target="_blank" rel="noopener noreferrer" aria-label="Vanya Gupta LeetCode" class="p-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-500 transition">
            ${ICONS.leetcode}
          </a>
          <a href="mailto:${BRAND.email}" aria-label="Email Vanya Gupta" class="p-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-500 transition">
            ${ICONS.mail}
          </a>
        </div>
      </div>

      <div class="mt-8 pt-6 border-t border-slate-200/70 dark:border-zinc-800/70 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-slate-500 dark:text-zinc-400">
        <p>&copy; ${new Date().getFullYear()} Vanya Gupta (${BRAND.roll}). All rights reserved.</p>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href="/blog" class="hover:text-brand-600 dark:hover:text-brand-400 transition">Blog</a>
          <a href="/terms" class="hover:text-brand-600 dark:hover:text-brand-400 transition">Terms &amp; Conditions</a>
          <a href="/privacy" class="hover:text-brand-600 dark:hover:text-brand-400 transition">Privacy Policy</a>
          <a href="/cookies" class="hover:text-brand-600 dark:hover:text-brand-400 transition">Cookie Policy</a>
          <a href="/gdpr" class="hover:text-brand-600 dark:hover:text-brand-400 transition">GDPR Compliance</a>
          <button type="button" id="open-cookie-prefs-btn" class="hover:text-brand-600 dark:hover:text-brand-400 transition underline underline-offset-2">Cookie Preferences</button>
          <a href="/sitemap.xml" class="hover:text-brand-600 dark:hover:text-brand-400 transition">Sitemap</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- GDPR Cookie Consent Banner -->
  <div id="cookie-banner" class="hidden fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:max-w-md z-50 no-print" role="region" aria-label="Cookie consent notice">
    <div class="cookie-banner-enter rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl shadow-2xl p-5">
      <div class="flex items-start gap-3">
        <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5Z"/><circle cx="9" cy="13" r="1"/><circle cx="13" cy="16" r="1"/><circle cx="15" cy="11" r="1"/></svg>
        </span>
        <div>
          <h2 class="font-display font-semibold text-sm text-slate-900 dark:text-white">Your Privacy &amp; Cookie Choices</h2>
          <p class="text-xs text-slate-600 dark:text-zinc-400 mt-1 leading-relaxed">
            We use strictly necessary cookies for authentication and security. With your consent, we also store preference and analytics cookies. See our <a href="/cookies" class="underline text-brand-600 dark:text-brand-400">Cookie Policy</a> and <a href="/gdpr" class="underline text-brand-600 dark:text-brand-400">GDPR notice</a>.
          </p>
        </div>
      </div>
      <div class="mt-4 flex flex-wrap gap-2">
        <button type="button" id="cookie-accept-all" class="flex-1 px-3.5 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white hover:bg-brand-700 transition">Accept All</button>
        <button type="button" id="cookie-reject-optional" class="flex-1 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-900 transition">Essential Only</button>
        <button type="button" id="cookie-customize-btn" class="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-zinc-300 hover:text-brand-600 dark:hover:text-brand-400 transition">Customize</button>
      </div>
    </div>
  </div>

  <!-- Cookie Preferences Modal -->
  <dialog id="cookie-modal" class="app-modal w-full max-w-lg rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 p-0 shadow-2xl">
    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-display font-bold text-lg">Manage Cookie Preferences</h2>
        <button type="button" data-close-modal="cookie-modal" class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-900" aria-label="Close modal">&times;</button>
      </div>
      <p class="text-xs text-slate-600 dark:text-zinc-400 mb-5 leading-relaxed">
        Control which categories of cookies and local storage technologies you permit under GDPR and ePrivacy guidelines. Preferences are recorded with a timestamped consent ID.
      </p>

      <div class="space-y-3">
        <div class="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/50">
          <div>
            <p class="text-sm font-semibold">Strictly Necessary Cookies</p>
            <p class="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Required for login sessions, OAuth state CSRF protection, and saving cookie consent.</p>
          </div>
          <span class="shrink-0 text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">Always On</span>
        </div>

        <label class="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-slate-200 dark:border-zinc-800 cursor-pointer hover:border-brand-400 transition">
          <div>
            <p class="text-sm font-semibold">Preference Cookies</p>
            <p class="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Remembers your light/dark theme choice and UI reading preferences across visits.</p>
          </div>
          <input type="checkbox" id="cookie-toggle-preferences" class="mt-1 h-4 w-4 accent-indigo-600 rounded" checked />
        </label>

        <label class="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-slate-200 dark:border-zinc-800 cursor-pointer hover:border-brand-400 transition">
          <div>
            <p class="text-sm font-semibold">Analytics Cookies</p>
            <p class="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Privacy-respecting aggregated metrics to help improve blog content and site performance.</p>
          </div>
          <input type="checkbox" id="cookie-toggle-analytics" class="mt-1 h-4 w-4 accent-indigo-600 rounded" />
        </label>
      </div>

      <div class="mt-6 flex flex-wrap justify-end gap-2">
        <button type="button" id="cookie-save-custom" class="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white hover:bg-brand-700 transition">Save Preferences</button>
        <button type="button" id="cookie-modal-accept-all" class="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-900 transition">Accept All</button>
      </div>
    </div>
  </dialog>

  <!-- Toast Container -->
  <div id="toast-container" class="fixed bottom-5 left-1/2 -translate-x-1/2 z-[70] flex flex-col gap-2 pointer-events-none no-print" aria-live="polite"></div>

  <script src="/js/main.js" defer></script>
  ${extraScripts}
</body>
</html>`;
}

module.exports = { BRAND, ICONS, LOGO_MARK_SVG, renderPage };
