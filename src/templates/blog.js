const { renderPage, BRAND } = require('./layout');
const { escapeHtml, formatDate, toIsoDate } = require('../utils');

function renderBlogIndexPage({ baseUrl, user, blogs = [], activeCategory = '', searchQuery = '' }) {
  const categories = ['All', ...Array.from(new Set(blogs.map((b) => b.category)))];

  const filtered = blogs.filter((b) => {
    const matchesCat = !activeCategory || activeCategory === 'All' || b.category.toLowerCase() === activeCategory.toLowerCase();
    const q = searchQuery.trim().toLowerCase();
    const matchesQ =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.excerpt.toLowerCase().includes(q) ||
      b.keywords.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Technical Blog — Vanya Gupta',
    description: 'High-signal articles on Smart India Hackathon, Node.js & SQLite, DSA interview patterns, FastAPI vs Flask, AWS/Render deployment, and AI portfolio projects.',
    url: `${baseUrl}/blog`,
    author: { '@type': 'Person', name: BRAND.name, url: baseUrl }
  };

  const body = `
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
    <nav aria-label="Breadcrumb" class="text-xs font-mono text-slate-500 dark:text-zinc-400 mb-6 flex items-center gap-2">
      <a href="/" class="hover:text-brand-600 dark:hover:text-brand-400">Home</a>
      <span>/</span>
      <span class="text-slate-800 dark:text-zinc-200">Blog</span>
    </nav>

    <div class="max-w-3xl mb-10">
      <p class="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400 mb-2">SEO Knowledge Hub</p>
      <h1 class="font-display font-bold text-4xl sm:text-5xl tracking-tight text-slate-900 dark:text-white">Engineering Blog &amp; Guides</h1>
      <p class="mt-3 text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
        Deep-dive tutorials and practical playbooks on Full-Stack Web Development, AI/ML engineering, Smart India Hackathon strategy, DSA patterns, and cloud deployment.
      </p>
    </div>

    <!-- Search & Filter Bar -->
    <div class="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-10">
      <div class="flex flex-wrap gap-2">
        ${categories
          .map((cat) => {
            const isActive = (cat === 'All' && !activeCategory) || cat.toLowerCase() === activeCategory.toLowerCase();
            const href = cat === 'All' ? '/blog' : `/blog?category=${encodeURIComponent(cat)}`;
            return `<a href="${href}" class="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
              isActive
                ? 'bg-brand-600 border-brand-600 text-white'
                : 'border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-slate-700 dark:text-zinc-300 hover:border-brand-500'
            }">${escapeHtml(cat)}</a>`;
          })
          .join('')}
      </div>
      <form action="/blog" method="GET" class="flex items-center gap-2 w-full md:w-80">
        ${activeCategory ? `<input type="hidden" name="category" value="${escapeHtml(activeCategory)}" />` : ''}
        <input type="search" name="q" value="${escapeHtml(searchQuery)}" placeholder="Search articles..." aria-label="Search blog articles" class="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
        <button type="submit" class="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition">Search</button>
      </form>
    </div>

    ${
      filtered.length === 0
        ? `<div class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-12 text-center">
            <p class="font-display font-bold text-lg">No matching articles found.</p>
            <a href="/blog" class="inline-block mt-4 text-sm font-semibold text-brand-600 dark:text-brand-400 underline">Clear filters</a>
          </div>`
        : `<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${filtered
              .map(
                (b) => `
              <article class="spotlight-card group rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/75 p-6 flex flex-col hover:border-brand-400/60">
                <div class="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-zinc-400 mb-3">
                  <span class="px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 font-semibold">${escapeHtml(b.category)}</span>
                  <span>${b.read_time} min &bull; ${Number(b.views || 0)} views</span>
                </div>
                <h2 class="font-display font-bold text-xl leading-snug text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition">
                  <a href="/blog/${escapeHtml(b.slug)}">${escapeHtml(b.title)}</a>
                </h2>
                <p class="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed flex-1">${escapeHtml(b.excerpt)}</p>
                <div class="mt-5 pt-4 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <span class="font-mono text-slate-500">${escapeHtml(formatDate(b.created_at))}</span>
                  <a href="/blog/${escapeHtml(b.slug)}" class="font-semibold text-brand-600 dark:text-brand-400">Read guide &rarr;</a>
                </div>
              </article>`
              )
              .join('')}
          </div>`
    }
  </section>`;

  return renderPage({
    title: 'Engineering Blog — Full-Stack, AI/ML, DSA & SIH Guides | Vanya Gupta',
    description:
      'Read technical blogs by Vanya Gupta on Smart India Hackathon strategy, Node.js & SQLite deployment on Render, top DSA patterns, FastAPI vs Flask, AWS checklists, and ML portfolio builds.',
    keywords:
      'Vanya Gupta blog, Smart India Hackathon blog, Node.js SQLite Render, DSA patterns guide, FastAPI vs Flask, AWS deployment checklist, machine learning portfolio projects',
    canonicalUrl: `${baseUrl}/blog`,
    baseUrl,
    jsonLd,
    user,
    activePath: '/blog',
    body
  });
}

function renderBlogDetailPage({ baseUrl, user, blog, related = [], isBookmarked = false }) {
  const canonicalUrl = `${baseUrl}/blog/${blog.slug}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.meta_description,
    keywords: blog.keywords,
    datePublished: toIsoDate(blog.created_at),
    dateModified: toIsoDate(blog.updated_at || blog.created_at),
    author: {
      '@type': 'Person',
      name: blog.author_name || BRAND.name,
      url: baseUrl
    },
    publisher: {
      '@type': 'Person',
      name: BRAND.name,
      url: baseUrl
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl
    },
    image: `${baseUrl}/images/og-preview.svg`
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: blog.title, item: canonicalUrl }
    ]
  };

  const tags = String(blog.keywords || '')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean)
    .slice(0, 7);

  const body = `
  <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
    <nav aria-label="Breadcrumb" class="text-xs font-mono text-slate-500 dark:text-zinc-400 mb-6 flex flex-wrap items-center gap-2">
      <a href="/" class="hover:text-brand-600 dark:hover:text-brand-400">Home</a>
      <span>/</span>
      <a href="/blog" class="hover:text-brand-600 dark:hover:text-brand-400">Blog</a>
      <span>/</span>
      <span class="text-slate-800 dark:text-zinc-200 truncate max-w-[260px] sm:max-w-md">${escapeHtml(blog.category)}</span>
    </nav>

    <header class="mb-8 pb-8 border-b border-slate-200 dark:border-zinc-800">
      <div class="flex flex-wrap items-center gap-2.5 text-xs font-mono mb-4">
        <span class="px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 font-semibold">${escapeHtml(blog.category)}</span>
        <span class="text-slate-500 dark:text-zinc-400">${escapeHtml(formatDate(blog.created_at))}</span>
        <span class="text-slate-400">&bull;</span>
        <span class="text-slate-500 dark:text-zinc-400">${blog.read_time} min read</span>
        <span class="text-slate-400">&bull;</span>
        <span class="text-slate-500 dark:text-zinc-400">${Number(blog.views || 0)} views</span>
      </div>
      <h1 class="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight leading-[1.15] text-slate-900 dark:text-white">
        ${escapeHtml(blog.title)}
      </h1>
      <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed">
        ${escapeHtml(blog.excerpt)}
      </p>
      <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-gradient-to-br from-brand-700 to-sky-500 text-white font-display font-bold text-xs flex items-center justify-center">VG</div>
          <div>
            <p class="text-sm font-semibold text-slate-900 dark:text-white">${escapeHtml(blog.author_name || 'Vanya Gupta')}</p>
            <p class="text-[11px] font-mono text-slate-500 dark:text-zinc-400">CSE Student • Full-Stack &amp; AI Developer</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            id="bookmark-btn"
            data-blog-id="${blog.id}"
            data-bookmarked="${isBookmarked ? '1' : '0'}"
            class="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700 hover:border-brand-500 transition ${isBookmarked ? 'bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border-brand-400' : ''}"
          >
            ${isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
          </button>
          <button type="button" data-copy="${escapeHtml(canonicalUrl)}" class="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700 hover:border-brand-500 transition">
            Share Link
          </button>
        </div>
      </div>
    </header>

    <!-- Dynamic Table of Contents injected by main.js -->
    <aside id="blog-toc-box" class="hidden mb-8 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-950/60 p-5">
      <p class="font-mono text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-2.5">In This Guide</p>
      <ul id="blog-toc-list" class="space-y-1.5 text-sm text-slate-700 dark:text-zinc-300"></ul>
    </aside>

    <!-- Main Article Content -->
    <div id="article-content" class="blog-prose text-slate-700 dark:text-zinc-300 text-[16px]">
      ${blog.content_html}
    </div>

    <!-- Keywords / Tags -->
    <div class="mt-10 pt-6 border-t border-slate-200 dark:border-zinc-800">
      <p class="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-3">Topics &amp; Keywords</p>
      <div class="flex flex-wrap gap-2">
        ${tags.map((tag) => `<a href="/blog?q=${encodeURIComponent(tag)}" class="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-brand-500 transition">#${escapeHtml(tag)}</a>`).join('')}
      </div>
    </div>

    <!-- Related Articles -->
    ${
      related.length > 0
        ? `<section class="mt-14 pt-10 border-t border-slate-200 dark:border-zinc-800">
            <h2 class="font-display font-bold text-2xl text-slate-900 dark:text-white mb-6">Read Next</h2>
            <div class="grid sm:grid-cols-2 gap-5">
              ${related
                .map(
                  (r) => `
                <a href="/blog/${escapeHtml(r.slug)}" class="group rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 p-5 hover:border-brand-500 transition">
                  <span class="font-mono text-[10px] uppercase tracking-wider text-brand-600 dark:text-brand-400 font-semibold">${escapeHtml(r.category)} &bull; ${r.read_time} min</span>
                  <h3 class="font-display font-bold text-base mt-1.5 text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition">${escapeHtml(r.title)}</h3>
                </a>`
                )
                .join('')}
            </div>
          </section>`
        : ''
    }
  </article>`;

  return renderPage({
    title: blog.meta_title || `${blog.title} | Vanya Gupta`,
    description: blog.meta_description || blog.excerpt,
    keywords: blog.keywords,
    canonicalUrl,
    baseUrl,
    ogType: 'article',
    jsonLd: [articleSchema, breadcrumbSchema],
    user,
    activePath: '/blog',
    body
  });
}

module.exports = { renderBlogIndexPage, renderBlogDetailPage };
