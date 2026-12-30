const { renderPage, BRAND, ICONS } = require('./layout');
const { escapeHtml, formatDate } = require('../utils');

function projectPreviewArt(theme) {
  switch (theme) {
    case 'tree':
      return `
      <div class="relative h-48 rounded-t-2xl overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-violet-950 p-5 flex flex-col justify-between border-b border-white/10">
        <div class="flex items-center justify-between text-[11px] font-mono text-indigo-200/90">
          <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>expr: (a + b) * (c - 3)</span>
          <span class="px-2 py-0.5 rounded-full bg-white/10 text-white">Postfix AST</span>
        </div>
        <div class="flex items-center justify-center my-1">
          <svg viewBox="0 0 260 96" class="w-full h-24" aria-hidden="true">
            <g stroke="rgba(165,180,252,0.55)" stroke-width="2">
              <line x1="130" y1="18" x2="72" y2="48"/>
              <line x1="130" y1="18" x2="188" y2="48"/>
              <line x1="72" y1="48" x2="40" y2="80"/>
              <line x1="72" y1="48" x2="104" y2="80"/>
              <line x1="188" y1="48" x2="156" y2="80"/>
              <line x1="188" y1="48" x2="220" y2="80"/>
            </g>
            <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="central">
              <circle cx="130" cy="18" r="13" fill="#4f46e5" stroke="#c7d2fe" stroke-width="1.5"/>
              <text x="130" y="18" fill="#ffffff">*</text>
              <circle cx="72" cy="48" r="12" fill="#0284c7" stroke="#bae6fd" stroke-width="1.5"/>
              <text x="72" y="48" fill="#ffffff">+</text>
              <circle cx="188" cy="48" r="12" fill="#0284c7" stroke="#bae6fd" stroke-width="1.5"/>
              <text x="188" y="48" fill="#ffffff">-</text>
              <circle cx="40" cy="80" r="11" fill="#0f172a" stroke="#34d399" stroke-width="1.5"/>
              <text x="40" y="80" fill="#6ee7b7">a</text>
              <circle cx="104" cy="80" r="11" fill="#0f172a" stroke="#34d399" stroke-width="1.5"/>
              <text x="104" y="80" fill="#6ee7b7">b</text>
              <circle cx="156" cy="80" r="11" fill="#0f172a" stroke="#fbbf24" stroke-width="1.5"/>
              <text x="156" y="80" fill="#fde68a">c</text>
              <circle cx="220" cy="80" r="11" fill="#0f172a" stroke="#a5b4fc" stroke-width="1.5"/>
              <text x="220" y="80" fill="#e0e7ff">3</text>
            </g>
          </svg>
        </div>
        <div class="flex gap-1.5">
          <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">NetworkX</span>
          <span class="px-2 py-0.5 rounded bg-indigo-500/25 text-indigo-200 text-[10px] font-mono">Matplotlib</span>
          <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-200 text-[10px] font-mono">Symbolic Vars</span>
        </div>
      </div>`;
    case 'tableau':
      return `
      <div class="relative h-48 rounded-t-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-sky-950 to-emerald-950 p-5 flex flex-col justify-between border-b border-white/10">
        <div class="flex items-center justify-between text-[11px] font-mono text-sky-200">
          <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-sky-400"></span>tableau://tesla-ev-sales</span>
          <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">EV Growth</span>
        </div>
        <div class="grid grid-cols-3 gap-2.5 my-2 items-end">
          <div class="rounded-xl bg-white/10 border border-white/10 p-2.5">
            <div class="text-[9px] uppercase tracking-wider text-slate-300">Trend</div>
            <div class="font-display font-bold text-base text-emerald-300 mt-0.5">Rising</div>
            <div class="text-[9px] font-mono text-slate-400 mt-1">Cleaned KPI</div>
          </div>
          <div class="col-span-2 rounded-xl bg-white/10 border border-white/10 p-2.5">
            <div class="flex items-end gap-1.5 h-14">
              <div class="flex-1 bg-sky-400/35 rounded-t h-[32%]"></div>
              <div class="flex-1 bg-sky-400/50 rounded-t h-[46%]"></div>
              <div class="flex-1 bg-sky-400/65 rounded-t h-[60%]"></div>
              <div class="flex-1 bg-cyan-400/75 rounded-t h-[74%]"></div>
              <div class="flex-1 bg-emerald-400/85 rounded-t h-[88%]"></div>
              <div class="flex-1 bg-emerald-300 rounded-t h-full"></div>
            </div>
          </div>
        </div>
        <div class="flex gap-1.5 text-[10px] font-mono">
          <span class="px-2 py-0.5 rounded bg-sky-500/20 text-sky-200">Tableau</span>
          <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200">Data Cleaning</span>
          <span class="px-2 py-0.5 rounded bg-white/10 text-slate-200">EV Adoption</span>
        </div>
      </div>`;
    case 'ai':
      return `
      <div class="relative h-48 rounded-t-2xl overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-cyan-950 p-5 flex flex-col justify-between border-b border-white/10">
        <div class="flex items-center justify-between text-[11px] font-mono text-cyan-300/90">
          <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>model: triage-rf-v2.1</span>
          <span class="px-2 py-0.5 rounded-full bg-white/10 text-white">218 ms</span>
        </div>
        <div class="grid grid-cols-3 gap-2.5 my-2">
          <div class="rounded-xl bg-white/10 backdrop-blur border border-white/10 p-2.5">
            <div class="text-[9px] uppercase tracking-wider text-slate-300">Confidence</div>
            <div class="font-display font-bold text-lg text-white mt-0.5">94.2%</div>
            <div class="h-1.5 rounded-full bg-white/15 mt-2 overflow-hidden"><div class="h-full w-[94%] bg-emerald-400 rounded-full"></div></div>
          </div>
          <div class="col-span-2 rounded-xl bg-white/10 backdrop-blur border border-white/10 p-2.5 flex flex-col justify-between">
            <div class="text-[9px] uppercase tracking-wider text-cyan-200">Signal Classification</div>
            <svg viewBox="0 0 180 42" class="w-full h-10 mt-1" aria-hidden="true">
              <path d="M0 32 C22 30, 32 14, 52 18 C70 22, 82 6, 104 12 C126 18, 140 28, 160 10 L180 8" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M0 32 C22 30, 32 14, 52 18 C70 22, 82 6, 104 12 C126 18, 140 28, 160 10 L180 8 L180 42 L0 42 Z" fill="url(#aiFill)" opacity="0.35"/>
              <defs><linearGradient id="aiFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></linearGradient></defs>
            </svg>
          </div>
        </div>
        <div class="flex gap-1.5">
          <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">FastAPI Ready</span>
          <span class="px-2 py-0.5 rounded bg-indigo-500/25 text-indigo-200 text-[10px] font-mono">REST /predict</span>
        </div>
      </div>`;
    case 'fullstack':
      return `
      <div class="relative h-48 rounded-t-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-5 flex flex-col justify-between border-b border-white/10">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          </div>
          <span class="font-mono text-[10px] text-indigo-200">sprint-14.board</span>
        </div>
        <div class="grid grid-cols-3 gap-2 my-1">
          <div class="rounded-lg bg-white/10 border border-white/10 p-2 space-y-1.5">
            <div class="text-[9px] font-mono text-slate-300">TODO</div>
            <div class="h-4 rounded bg-indigo-400/35 border border-indigo-300/30"></div>
            <div class="h-4 rounded bg-white/15"></div>
          </div>
          <div class="rounded-lg bg-white/10 border border-white/10 p-2 space-y-1.5">
            <div class="text-[9px] font-mono text-amber-300">IN PROG</div>
            <div class="h-4 rounded bg-amber-400/35 border border-amber-300/30"></div>
            <div class="h-6 rounded bg-sky-400/30 border border-sky-300/30"></div>
          </div>
          <div class="rounded-lg bg-white/10 border border-white/10 p-2 space-y-1.5">
            <div class="text-[9px] font-mono text-emerald-300">SHIPPED</div>
            <div class="h-4 rounded bg-emerald-400/35 border border-emerald-300/30"></div>
            <div class="h-4 rounded bg-emerald-400/20"></div>
          </div>
        </div>
        <div class="flex items-center justify-between text-[10px] font-mono text-slate-300">
          <span>AWS RDS • Synced</span>
          <span class="text-emerald-300">99.9% uptime</span>
        </div>
      </div>`;
    case 'hackathon':
      return `
      <div class="relative h-48 rounded-t-2xl overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-900 p-5 flex flex-col justify-between border-b border-white/10">
        <div class="flex items-center justify-between text-[10px] font-mono text-emerald-200">
          <span>SIH FINALIST BUILD</span>
          <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30">-28% Fuel</span>
        </div>
        <div class="relative rounded-xl bg-black/25 border border-emerald-400/20 h-24 overflow-hidden">
          <svg viewBox="0 0 280 96" class="w-full h-full" aria-hidden="true">
            <g stroke="rgba(52,211,153,0.16)" stroke-width="1">
              <path d="M0 24h280M0 48h280M0 72h280M56 0v96M112 0v96M168 0v96M224 0v96"/>
            </g>
            <path d="M24 72 C62 68, 70 28, 114 34 C156 40, 178 16, 212 24 C236 30, 240 62, 260 54" fill="none" stroke="#34d399" stroke-width="3" stroke-dasharray="6 4" stroke-linecap="round"/>
            <circle cx="24" cy="72" r="5" fill="#10b981"/><circle cx="114" cy="34" r="5" fill="#fbbf24"/>
            <circle cx="212" cy="24" r="5" fill="#f43f5e"/><circle cx="260" cy="54" r="5" fill="#38bdf8"/>
          </svg>
          <span class="absolute bottom-1.5 right-2.5 text-[9px] font-mono text-emerald-200/80">14 active nodes</span>
        </div>
        <div class="flex gap-1.5 text-[10px] font-mono">
          <span class="px-2 py-0.5 rounded bg-white/10 text-white">Optimal Route Engine</span>
          <span class="px-2 py-0.5 rounded bg-teal-500/20 text-teal-200">Live Telemetry</span>
        </div>
      </div>`;
    default:
      return `
      <div class="relative h-48 rounded-t-2xl overflow-hidden bg-gradient-to-br from-violet-950 via-slate-900 to-indigo-950 p-5 flex flex-col justify-between border-b border-white/10">
        <div class="flex items-center justify-between text-[10px] font-mono text-violet-200">
          <span>codepulse://streak</span>
          <span class="text-amber-300">🔥 32-day streak</span>
        </div>
        <div class="grid grid-cols-10 gap-1.5 my-2">
          ${[2,3,1,4,3,2,4,4,3,2, 1,2,4,3,4,4,2,3,4,4, 3,4,4,2,3,1,4,3,2,4]
            .map((lvl) => {
              const cls = lvl === 4 ? 'bg-indigo-400' : lvl === 3 ? 'bg-indigo-500/70' : lvl === 2 ? 'bg-indigo-600/45' : 'bg-white/10';
              return `<span class="h-4 rounded ${cls}"></span>`;
            }).join('')}
        </div>
        <div class="flex items-center justify-between text-[10px] font-mono text-slate-300">
          <span>Spaced Repetition</span>
          <span class="text-indigo-300">450+ Solved</span>
        </div>
      </div>`;
  }
}

function renderHomePage({ baseUrl, user, projects = [], blogs = [] }) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: BRAND.name,
    alternateName: 'Vanya Gupta CS24058',
    url: baseUrl,
    email: `mailto:${BRAND.email}`,
    telephone: BRAND.phone,
    jobTitle: 'B.Tech CSE Student | Python, Data Structures & Algorithms, Data Analysis & Visualization',
    description:
      'Third-year B.Tech CSE student at S. B. Jain Institute of Technology, Management and Research, Nagpur, focused on Python, DSA, software development, and data analysis.',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'S. B. Jain Institute of Technology, Management and Research, Nagpur'
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nagpur',
      addressRegion: 'Maharashtra',
      addressCountry: 'India'
    },
    sameAs: [BRAND.github, BRAND.linkedin, BRAND.leetcode],
    knowsAbout: [
      'C', 'Python', 'Java', 'SQL', 'HTML', 'CSS',
      'Tableau', 'MS Excel', 'Matplotlib', 'NetworkX',
      'GitHub', 'VS Code',
      'Data Structures and Algorithms', 'Object-Oriented Programming', 'DBMS', 'Data Analysis', 'Data Visualization'
    ]
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Vanya Gupta — Portfolio & Technical Blog',
    url: baseUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/blog?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m8 9-4 3 4 3m8-6 4 3-4 3m-3-9-2 12"/></svg>`,
      accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60',
      items: ['Python', 'C', 'Java', 'SQL (Learning)']
    },
    {
      title: 'Web Technologies',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path stroke-linecap="round" d="M3 9h18M9 9v11"/></svg>`,
      accent: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60',
      items: ['HTML', 'CSS', 'Tailwind CSS']
    },
    {
      title: 'Data, Visualization & Tools',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 19h16M7 16V9m5 7V5m5 11v-4"/></svg>`,
      accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60',
      items: ['Tableau', 'MS Excel', 'Matplotlib', 'NetworkX', 'GitHub', 'VS Code']
    },
    {
      title: 'Core CS Concepts',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2"/><path stroke-linecap="round" d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/></svg>`,
      accent: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/60',
      items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS (Ongoing)', 'Operating Systems', 'Computer Architecture', 'Discrete Math & Graph Theory']
    }
  ];

  const timeline = [
    {
      period: '2025 – 2026',
      tag: 'Achievement',
      title: 'Winner — Tug of War, College Fest',
      org: 'S. B. Jain Institute of Technology, Management and Research, Nagpur',
      desc: 'Led teamwork, coordination, and competitive spirit to win the Tug of War championship at the annual college fest.'
    },
    {
      period: '2024 – 2025',
      tag: 'Academic Award',
      title: 'Academic Excellence Award — 10/10 SGPA (2nd Semester)',
      org: 'S. B. Jain Institute of Technology, Management and Research, Nagpur',
      desc: 'Achieved a perfect 10/10 SGPA in the 2nd semester while building strong fundamentals in Python, Data Structures, and OOP.'
    },
    {
      period: '2024 – Present',
      tag: 'Education',
      title: 'B.Tech in Computer Science and Engineering — CGPA: 9.87',
      org: 'S. B. Jain Institute of Technology, Management and Research • Nagpur, India',
      desc: 'Coursework: Data Structures, Python Programming, Object-Oriented Programming, Computer Architecture and Organization, Discrete Mathematics & Graph Theory, Operating Systems, and Database Management Systems (ongoing).'
    },
    {
      period: '2024',
      tag: 'Education • Medal',
      title: 'Class XII (ISC) — 74.5% (Medal Recipient)',
      org: 'The Chanda Devi School and Junior College • Nagpur',
      desc: 'Awarded a medal for scoring 74.5% in the ISC Class XII board examinations.'
    },
    {
      period: '2022',
      tag: 'Education',
      title: 'Class X — 88.4%',
      org: 'Seventh Day Adventist Higher Secondary School • Nagpur',
      desc: 'Completed secondary schooling with strong performance in mathematics and science.'
    }
  ];

  const projectsHtml = projects
    .map((p, idx) => {
      const stack = Array.isArray(p.tech_stack) ? p.tech_stack : [];
      const delayClass = `reveal-delay-${(idx % 4) + 1}`;
      return `
      <article class="reveal ${delayClass} spotlight-card group rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/80 shadow-sm hover:shadow-xl hover:border-brand-400/60 dark:hover:border-brand-500/50 flex flex-col">
        ${projectPreviewArt(p.preview_theme)}
        <div class="p-6 flex-1 flex flex-col">
          <div class="flex items-center justify-between gap-2 mb-2.5">
            <span class="font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-800/70">${escapeHtml(p.badge || 'Project')}</span>
          </div>
          <h3 class="font-display font-bold text-xl text-slate-900 dark:text-white leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400 transition">
            ${escapeHtml(p.title)}
          </h3>
          <p class="mt-2.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed flex-1">
            ${escapeHtml(p.summary)}
          </p>
          <div class="mt-4 flex flex-wrap gap-1.5">
            ${stack.map((tech) => `<span class="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200/70 dark:border-zinc-800">${escapeHtml(tech)}</span>`).join('')}
          </div>
          <div class="mt-6 pt-4 border-t border-slate-100 dark:border-zinc-800/80 flex items-center gap-3">
            <button
              type="button"
              data-open-demo="${escapeHtml(p.slug)}"
              data-demo-title="${escapeHtml(p.title)}"
              data-demo-summary="${escapeHtml(p.summary)}"
              data-demo-stack="${escapeHtml(stack.join(', '))}"
              data-demo-repo="${escapeHtml(p.repo_url)}"
              class="btn-primary flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold"
            >
              <span>Live Demo</span>
              ${ICONS.arrowUpRight}
            </button>
            <a href="${escapeHtml(p.repo_url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700 text-slate-800 dark:text-zinc-200 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition">
              ${ICONS.github}
              <span>GitHub Repo</span>
            </a>
          </div>
        </div>
      </article>`;
    })
    .join('');

  const skillsHtml = skillCategories
    .map(
      (cat, idx) => `
      <div class="reveal reveal-delay-${(idx % 4) + 1} rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 p-6 hover:border-brand-400/60 dark:hover:border-brand-500/40 transition-all duration-300">
        <div class="flex items-center gap-3 mb-5">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center ${cat.accent}">
            ${cat.icon}
          </div>
          <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">${escapeHtml(cat.title)}</h3>
        </div>
        <div class="flex flex-wrap gap-2">
          ${cat.items
            .map(
              (item) => `
              <span class="skill-chip inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium border border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-900/80 text-slate-800 dark:text-zinc-200">
                <span class="w-1.5 h-1.5 rounded-full bg-brand-500/80"></span>
                ${escapeHtml(item)}
              </span>`
            )
            .join('')}
        </div>
      </div>`
    )
    .join('');

  const timelineHtml = timeline
    .map(
      (item, idx) => `
      <div class="reveal reveal-delay-${(idx % 3) + 1} relative pl-10 pb-10 last:pb-0">
        <span class="absolute left-0 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-brand-600 bg-white dark:bg-zinc-950 ring-4 ring-brand-50 dark:ring-brand-950/60">
          <span class="h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400"></span>
        </span>
        <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 p-5 sm:p-6 hover:border-brand-400/50 transition">
          <div class="flex flex-wrap items-center gap-2.5 mb-2">
            <span class="font-mono text-xs font-semibold text-brand-600 dark:text-brand-400">${escapeHtml(item.period)}</span>
            <span class="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800">${escapeHtml(item.tag)}</span>
          </div>
          <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">${escapeHtml(item.title)}</h3>
          <p class="text-xs font-medium text-slate-500 dark:text-zinc-400 mt-0.5">${escapeHtml(item.org)}</p>
          <p class="text-sm text-slate-600 dark:text-zinc-400 mt-3 leading-relaxed">${escapeHtml(item.desc)}</p>
        </div>
      </div>`
    )
    .join('');

  const blogsHtml = blogs
    .slice(0, 6)
    .map(
      (b, idx) => `
      <article class="reveal reveal-delay-${(idx % 3) + 1} spotlight-card group rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/75 p-6 flex flex-col hover:border-brand-400/60 dark:hover:border-brand-500/40">
        <div class="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-zinc-400 mb-3">
          <span class="px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 font-semibold">${escapeHtml(b.category)}</span>
          <span>${b.read_time} min read</span>
        </div>
        <h3 class="font-display font-bold text-lg leading-snug text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition">
          <a href="/blog/${escapeHtml(b.slug)}">${escapeHtml(b.title)}</a>
        </h3>
        <p class="mt-2.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed flex-1">
          ${escapeHtml(b.excerpt)}
        </p>
        <div class="mt-5 pt-4 border-t border-slate-100 dark:border-zinc-800/70 flex items-center justify-between text-xs">
          <span class="font-mono text-slate-500 dark:text-zinc-500">${escapeHtml(formatDate(b.created_at))}</span>
          <a href="/blog/${escapeHtml(b.slug)}" class="font-semibold text-brand-600 dark:text-brand-400 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">Read article &rarr;</a>
        </div>
      </article>`
    )
    .join('');

  const body = `
  <!-- HERO SECTION -->
  <section class="relative overflow-hidden border-b border-slate-200/70 dark:border-zinc-800/70 bg-grid-pattern">
    <canvas id="hero-canvas" class="absolute inset-0 w-full h-full pointer-events-none opacity-65 dark:opacity-55" aria-hidden="true"></canvas>
    <div class="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-500/15 blur-3xl"></div>
    <div class="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-sky-500/15 blur-3xl"></div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
      <div class="grid lg:grid-cols-12 gap-12 items-center">
        <!-- Left Copy -->
        <div class="lg:col-span-7">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-900/80 bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-medium mb-6 animate-pulse-soft">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            Seeking Software Dev &amp; Data Analyst Internships
          </div>

          <h1 class="font-display font-bold text-5xl sm:text-6xl lg:text-[4.25rem] tracking-tight leading-[1.06] text-slate-900 dark:text-white">
            Hi, I’m <span class="text-gradient">Vanya Gupta</span>
          </h1>

          <p class="mt-4 font-display font-semibold text-lg sm:text-xl text-slate-700 dark:text-zinc-200">
            B.Tech CSE Student | Python, Data Structures &amp; Algorithms, Data Analysis &amp; Visualization
          </p>

          <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
            Solving real-world problems through clean software development, strong CS fundamentals, and insightful data visualization.
          </p>

          <!-- Primary CTAs -->
          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#projects" class="btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold">
              <span>View Projects</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 5v14m0 0-6-6m6 6 6-6"/></svg>
            </a>
            <a href="#resume" id="hero-resume-btn" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold border border-slate-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/80 text-slate-900 dark:text-white hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition shadow-sm">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>
              <span>Download Resume</span>
            </a>
          </div>

          <!-- Social Icons -->
          <div class="mt-8 flex items-center gap-3">
            <span class="font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-zinc-500 mr-1">Connect</span>
            <a href="${BRAND.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="p-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-slate-700 dark:text-zinc-300 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 hover:-translate-y-0.5 transition">
              ${ICONS.github}
            </a>
            <a href="${BRAND.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="p-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-slate-700 dark:text-zinc-300 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 hover:-translate-y-0.5 transition">
              ${ICONS.linkedin}
            </a>
            <a href="${BRAND.leetcode}" target="_blank" rel="noopener noreferrer" aria-label="LeetCode" class="p-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-slate-700 dark:text-zinc-300 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 hover:-translate-y-0.5 transition">
              ${ICONS.leetcode}
            </a>
            <a href="mailto:${BRAND.email}" aria-label="Email" class="p-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-slate-700 dark:text-zinc-300 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 hover:-translate-y-0.5 transition">
              ${ICONS.mail}
            </a>
          </div>
        </div>

        <!-- Right Interactive Developer Card -->
        <div class="lg:col-span-5">
          <div class="animate-float-slow rounded-3xl border border-slate-200/90 dark:border-zinc-800 bg-slate-950 text-slate-100 shadow-2xl overflow-hidden">
            <div class="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-slate-900/90">
              <div class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              </div>
              <span class="font-mono text-[11px] text-slate-400">vanya.profile.ts</span>
              <span class="font-mono text-[10px] text-emerald-400">● live</span>
            </div>
            <div class="p-6 font-mono text-xs sm:text-[13px] leading-7">
              <p><span class="text-indigo-400">const</span> <span class="text-sky-300">developer</span> = {</p>
              <p class="pl-5"><span class="text-slate-400">name:</span> <span class="text-emerald-300">'Vanya Gupta'</span>,</p>
              <p class="pl-5"><span class="text-slate-400">id:</span> <span class="text-emerald-300">'CS24058'</span>,</p>
              <p class="pl-5"><span class="text-slate-400">focus:</span> [<span class="text-amber-300">'Python'</span>, <span class="text-amber-300">'DSA'</span>, <span class="text-amber-300">'Data Analytics'</span>],</p>
              <p class="pl-5"><span class="text-slate-400">stack:</span> <span class="text-emerald-300">'C • Python • Java • Tableau'</span>,</p>
              <p class="pl-5"><span class="text-slate-400">openTo:</span> <span class="text-emerald-300">'SWE / Data Analyst Intern'</span>,</p>
              <p class="pl-5"><span class="text-slate-400">now:</span> <span id="typing-role" class="text-cyan-300">Building real-world solutions</span><span class="cursor-blink text-cyan-300">▌</span></p>
              <p>};</p>
            </div>
            <div class="grid grid-cols-3 border-t border-white/10 bg-white/[0.03] divide-x divide-white/10 text-center py-3.5">
              <div>
                <p class="font-display font-bold text-lg text-white">9.87</p>
                <p class="text-[10px] font-mono uppercase tracking-wider text-slate-400">CGPA</p>
              </div>
              <div>
                <p class="font-display font-bold text-lg text-white">10/10</p>
                <p class="text-[10px] font-mono uppercase tracking-wider text-slate-400">2nd Sem SGPA</p>
              </div>
              <div>
                <p class="font-display font-bold text-lg text-white">6+</p>
                <p class="text-[10px] font-mono uppercase tracking-wider text-slate-400">Tech Blogs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FEATURED PROJECTS -->
  <section id="projects" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
    <div class="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
      <div>
        <p class="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400 mb-2">01 / Selected Work</p>
        <h2 class="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">Featured Projects</h2>
      </div>
      <p class="text-sm text-slate-600 dark:text-zinc-400 max-w-md">
        Hands-on builds spanning Python data structures, interactive Tableau analytics, and full-stack web engineering.
      </p>
    </div>

    <div class="grid md:grid-cols-2 gap-7">
      ${projectsHtml}
    </div>
  </section>

  <!-- TECHNICAL SKILLS (NO PERCENTAGE BARS) -->
  <section id="skills" class="border-y border-slate-200/70 dark:border-zinc-800/70 bg-slate-50/70 dark:bg-zinc-950/40 py-20 sm:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="reveal max-w-2xl mb-12">
        <p class="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400 mb-2">02 / Engineering Stack</p>
        <h2 class="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">Technical Skills</h2>
        <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400">
          Languages, frameworks, cloud platforms, and core computer science fundamentals I use to ship reliable software.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        ${skillsHtml}
      </div>
    </div>
  </section>

  <!-- EXPERIENCE, HACKATHONS & ACHIEVEMENTS TIMELINE -->
  <section id="experience" class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
    <div class="reveal max-w-2xl mb-12">
      <p class="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400 mb-2">03 / Journey</p>
      <h2 class="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">Education &amp; Achievements</h2>
    </div>

    <div class="relative" id="timeline-wrapper">
      <div class="absolute left-[9px] top-3 bottom-3 w-0.5 bg-slate-200 dark:bg-zinc-800" aria-hidden="true"></div>
      <div id="timeline-progress" class="timeline-line-fill absolute left-[9px] top-3 w-0.5 bg-gradient-to-b from-indigo-600 via-sky-500 to-emerald-500" aria-hidden="true"></div>
      ${timelineHtml}
    </div>
  </section>

  <!-- ABOUT ME & RESUME -->
  <section id="about" class="border-y border-slate-200/70 dark:border-zinc-800/70 bg-slate-50/70 dark:bg-zinc-950/40 py-20 sm:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-7 reveal">
          <p class="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400 mb-2">04 / Profile</p>
          <h2 class="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">About Me</h2>
          <p class="mt-5 text-base sm:text-lg text-slate-700 dark:text-zinc-300 leading-relaxed">
            I’m <strong>Vanya Gupta</strong>, a third-year B.Tech CSE student at <strong>S. B. Jain Institute of Technology, Management and Research, Nagpur</strong> (CGPA <strong>9.87</strong>, ID <strong>CS24058</strong>) with a strong foundation in <strong>Python</strong>, <strong>Data Structures &amp; Algorithms</strong>, and <strong>Object-Oriented Programming</strong>. Driven by a genuine interest in solving real-world problems through software development and data analysis, I am seeking a <strong>Software Development or Data Analyst internship</strong> to apply skills in Python, SQL, data visualization, and problem-solving within a practical, fast-paced environment.
          </p>
          <div class="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
              <p class="text-[11px] font-mono text-slate-500 dark:text-zinc-500 uppercase">Degree</p>
              <p class="font-display font-semibold text-sm mt-1">B.Tech CSE</p>
            </div>
            <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
              <p class="text-[11px] font-mono text-slate-500 dark:text-zinc-500 uppercase">CGPA</p>
              <p class="font-display font-semibold text-sm mt-1">9.87 / 10</p>
            </div>
            <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
              <p class="text-[11px] font-mono text-slate-500 dark:text-zinc-500 uppercase">Location</p>
              <p class="font-display font-semibold text-sm mt-1">Nagpur, India</p>
            </div>
            <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
              <p class="text-[11px] font-mono text-slate-500 dark:text-zinc-500 uppercase">Status</p>
              <p class="font-display font-semibold text-sm mt-1 text-emerald-600 dark:text-emerald-400">Open to Intern</p>
            </div>
          </div>
        </div>

        <!-- #resume anchor card -->
        <div id="resume" class="lg:col-span-5 reveal reveal-delay-2">
          <div class="rounded-3xl border border-brand-200/80 dark:border-brand-900/70 bg-white dark:bg-zinc-950 p-6 sm:p-7 shadow-lg">
            <div class="flex items-center justify-between gap-2 mb-4">
              <span class="font-mono text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">Resume / CV</span>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">Updated Dec 2026</span>
            </div>
            <h3 class="font-display font-bold text-xl text-slate-900 dark:text-white">Vanya Gupta — Curriculum Vitae</h3>
            <p class="text-sm text-slate-600 dark:text-zinc-400 mt-2 leading-relaxed">
              One-page technical resume featuring Expression Tree Evaluator, Tesla EV Sales Dashboard, 9.87 CGPA, and coursework in DSA, OOP, OS &amp; DBMS.
            </p>
            <div class="mt-6 flex flex-col sm:flex-row gap-2.5">
              <button type="button" id="open-resume-modal" class="btn-primary flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>
                <span>Preview &amp; Print PDF</span>
              </button>
              <a href="/resume/download" class="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700 hover:border-brand-500 transition">
                <span>Download Copy</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FEATURED SEO BLOG ARTICLES -->
  <section id="blog" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
    <div class="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
      <div>
        <p class="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400 mb-2">05 / Technical Writing</p>
        <h2 class="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">Latest Engineering Articles</h2>
      </div>
      <a href="/blog" class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
        View all ${blogs.length}+ articles &rarr;
      </a>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${blogsHtml}
    </div>
  </section>

  <!-- CONTACT SECTION -->
  <section id="contact" class="border-t border-slate-200/70 dark:border-zinc-800/70 bg-slate-50/70 dark:bg-zinc-950/40 py-20 sm:py-24">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-5 reveal">
          <p class="font-mono text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400 mb-2">06 / Get in Touch</p>
          <h2 class="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">Let’s Build Something Useful</h2>
          <p class="mt-4 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            Have an internship opportunity, hackathon idea, or engineering question? Send a quick message—or reach out directly via email.
          </p>

          <div class="mt-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 flex items-center justify-between gap-3">
            <a href="mailto:${BRAND.email}" class="flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-zinc-100 hover:text-brand-600 dark:hover:text-brand-400 truncate">
              <span class="p-2 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 shrink-0">${ICONS.mail}</span>
              <span class="truncate">${BRAND.email}</span>
            </a>
            <button type="button" data-copy="${BRAND.email}" class="shrink-0 text-xs font-mono px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-zinc-700 hover:border-brand-500 transition">Copy</button>
          </div>

          <div class="mt-3 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 flex items-center justify-between gap-3">
            <a href="tel:${BRAND.phone.replace(/\s+/g, '')}" class="flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-zinc-100 hover:text-brand-600 dark:hover:text-brand-400 truncate">
              <span class="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>
              </span>
              <span class="truncate">${BRAND.phone}</span>
            </a>
            <button type="button" data-copy="${BRAND.phone}" class="shrink-0 text-xs font-mono px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-zinc-700 hover:border-brand-500 transition">Copy</button>
          </div>

          <div class="mt-5 flex items-center gap-3">
            <a href="${BRAND.github}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-brand-500 transition">${ICONS.github} GitHub</a>
            <a href="${BRAND.linkedin}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-brand-500 transition">${ICONS.linkedin} LinkedIn</a>
          </div>
        </div>

        <div class="lg:col-span-7 reveal reveal-delay-2">
          <form id="contact-form" class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 shadow-sm space-y-4">
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-name" class="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">Name</label>
                <input id="contact-name" name="name" type="text" required value="${user ? escapeHtml(user.name) : ''}" placeholder="Your name" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <div>
                <label for="contact-email" class="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">Email</label>
                <input id="contact-email" name="email" type="email" required value="${user ? escapeHtml(user.email) : ''}" placeholder="you@example.com" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
            </div>
            <div>
              <label for="contact-message" class="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1.5">Message</label>
              <textarea id="contact-message" name="message" rows="4" required placeholder="Tell me about your role, project, or collaboration idea..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-y"></textarea>
            </div>
            <div id="contact-feedback" class="hidden text-xs font-medium rounded-xl px-4 py-2.5"></div>
            <button type="submit" id="contact-submit-btn" class="btn-primary w-full py-3 rounded-xl text-sm font-semibold">
              Send Message
            </button>
            <p class="text-[11px] text-slate-500 dark:text-zinc-500 text-center">
              Protected by our <a href="/privacy" class="underline hover:text-brand-600">Privacy Policy</a> &amp; <a href="/gdpr" class="underline hover:text-brand-600">GDPR guidelines</a>.
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- Project Live Demo Preview Modal -->
  <dialog id="demo-modal" class="app-modal w-full max-w-xl rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 p-0 shadow-2xl">
    <div class="p-6">
      <div class="flex items-start justify-between gap-4">
        <div>
          <span class="font-mono text-[10px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">● Interactive Demo Preview</span>
          <h3 id="demo-modal-title" class="font-display font-bold text-xl mt-1"></h3>
        </div>
        <button type="button" data-close-modal="demo-modal" class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-900" aria-label="Close modal">&times;</button>
      </div>
      <p id="demo-modal-summary" class="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed"></p>
      <div class="mt-4 p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs leading-6 border border-white/10">
        <p class="text-emerald-400">$ curl -s ${escapeHtml(baseUrl)}/api/projects</p>
        <p class="text-slate-300 mt-1">{ "project": "<span id="demo-modal-slug">project</span>", "status": "ok" }</p>
        <p class="text-sky-300 mt-2"># Stack: <span id="demo-modal-stack"></span></p>
      </div>
      <div class="mt-6 flex flex-wrap justify-end gap-2.5">
        <button type="button" data-close-modal="demo-modal" class="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-900">Close</button>
        <a id="demo-modal-repo" href="#" target="_blank" rel="noopener noreferrer" class="btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold">
          ${ICONS.github}
          <span>Open GitHub Repository</span>
        </a>
      </div>
    </div>
  </dialog>

  <!-- Printable Resume Modal -->
  <dialog id="resume-modal" class="app-modal w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 p-0 shadow-2xl">
    <div class="p-4 sm:p-6 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between no-print">
      <h3 class="font-display font-bold text-base">Resume Preview — Vanya Gupta</h3>
      <div class="flex items-center gap-2">
        <button type="button" id="print-resume-btn" class="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-semibold">Print / Save as PDF</button>
        <button type="button" data-close-modal="resume-modal" class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-900" aria-label="Close modal">&times;</button>
      </div>
    </div>
    <div id="resume-printable" class="p-6 sm:p-8 space-y-5 text-sm leading-relaxed">
      <div class="border-b border-slate-200 dark:border-zinc-800 pb-4">
        <h2 class="font-display font-bold text-2xl">Vanya Gupta</h2>
        <p class="text-brand-600 dark:text-brand-400 font-medium text-sm">B.Tech CSE Student | Python, Data Structures &amp; Algorithms, Data Analysis &amp; Visualization</p>
        <p class="text-xs text-slate-500 dark:text-zinc-400 mt-1">${BRAND.email} &bull; ${BRAND.phone} &bull; ${BRAND.location} &bull; <a href="${BRAND.linkedin}" target="_blank" rel="noopener noreferrer" class="underline">${BRAND.linkedin.replace(/^https?:\/\/(www\.)?/, '')}</a> &bull; <a href="${BRAND.github}" target="_blank" rel="noopener noreferrer" class="underline">${BRAND.github.replace(/^https?:\/\/(www\.)?/, '')}</a></p>
      </div>
      <div>
        <h4 class="font-mono text-xs uppercase tracking-wider font-bold text-slate-500 mb-1.5">Objective</h4>
        <p class="text-xs">Third-year B.Tech CSE student with a strong foundation in Python, Data Structures &amp; Algorithms, and Object-Oriented Programming, driven by a genuine interest in solving real-world problems through software development and data analysis. Seeking a Software Development or Data Analyst internship to apply skills in Python, SQL, data visualization, and problem-solving within a practical, fast-paced environment.</p>
      </div>
      <div>
        <h4 class="font-mono text-xs uppercase tracking-wider font-bold text-slate-500 mb-1.5">Skills</h4>
        <p class="text-xs"><strong>Programming Languages:</strong> C, Python, Java &bull; <strong>Web:</strong> HTML, CSS &bull; <strong>Data &amp; Visualization:</strong> Tableau, MS Excel &bull; <strong>Tools:</strong> GitHub, VS Code &bull; <strong>Core CS:</strong> Data Structures, Algorithms, Object-Oriented Programming, DBMS (currently pursuing).</p>
      </div>
      <div>
        <h4 class="font-mono text-xs uppercase tracking-wider font-bold text-slate-500 mb-1.5">Education</h4>
        <ul class="list-disc ml-5 space-y-1 text-xs">
          <li><strong>B.Tech in CSE | CGPA: 9.87 (2024):</strong> S. B. Jain Institute of Technology, Management and Research, Nagpur. Coursework: Data Structures, Python, OOP, Computer Architecture &amp; Organization, Discrete Math &amp; Graph Theory, OS, DBMS (ongoing).</li>
          <li><strong>Class XII (ISC) | 74.5% (2024):</strong> The Chanda Devi School and Junior College, Nagpur.</li>
          <li><strong>Class X | 88.4% (2022):</strong> Seventh Day Adventist Higher Secondary School, Nagpur.</li>
        </ul>
      </div>
      <div>
        <h4 class="font-mono text-xs uppercase tracking-wider font-bold text-slate-500 mb-1.5">Project Experience</h4>
        <ul class="list-disc ml-5 space-y-1.5 text-xs">
          <li><strong>Expression Tree Generator and Evaluator (Python, Data Structures, Matplotlib, NetworkX):</strong> Designed and implemented a binary tree in Python to parse and evaluate mathematical expressions via postfix conversion; built a variable-handling module for symbolic inputs and visualized trees using NetworkX and Matplotlib.</li>
          <li><strong>Tesla EV Sales Dashboard (Tableau, Data Visualization, Data Analysis):</strong> Built a Tableau dashboard analyzing Tesla EV sales data, applying data cleaning and visualization techniques to uncover EV adoption trends.</li>
        </ul>
      </div>
      <div>
        <h4 class="font-mono text-xs uppercase tracking-wider font-bold text-slate-500 mb-1.5">Achievements</h4>
        <p class="text-xs">Academic Excellence Award – 10/10 SGPA (2nd Semester) &bull; Medal for scoring 74.5% in ISC &bull; Winner – Tug of War, College Fest 2025–26</p>
      </div>
    </div>
  </dialog>`;

  return renderPage({
    title: 'Vanya Gupta | Full-Stack & AI Developer — CSE Student Portfolio & Tech Blog',
    description:
      'Official portfolio and technical blog of Vanya Gupta (CS24058), Computer Science & Engineering student, Full-Stack & AI Developer. Explore Python, React, Node.js, AWS & ML projects.',
    keywords:
      'Vanya Gupta, Vanya Gupta portfolio, Full-Stack Developer, AI Developer, Computer Science Engineering student, CS24058, Python developer, Node.js SQLite, Smart India Hackathon, software engineering intern India, DSA blog',
    canonicalUrl: `${baseUrl}/`,
    baseUrl,
    jsonLd: [personSchema, websiteSchema],
    user,
    activePath: '/',
    body
  });
}

module.exports = { renderHomePage };
