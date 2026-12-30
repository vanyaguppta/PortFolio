const seedProjects = [
  {
    slug: 'expression-tree-evaluator',
    title: 'Expression Tree Generator and Evaluator',
    summary:
      'Evaluating symbolic mathematical expressions manually or with naive string parsing breaks easily on nested precedence and non-numeric variables. Built in Python using a custom binary tree and postfix conversion, this tool parses, resolves symbolic variables, evaluates expressions, and visualizes the resulting tree via NetworkX and Matplotlib.',
    tech_stack: ['Python', 'Data Structures', 'Matplotlib', 'NetworkX'],
    live_url: '#demo-expression-tree-evaluator',
    repo_url: 'https://github.com/vanyaguppta',
    preview_theme: 'tree',
    badge: 'Python • DSA',
    sort_order: 1
  },
  {
    slug: 'tesla-ev-sales-dashboard',
    title: 'Tesla EV Sales Dashboard',
    summary:
      'Raw EV sales spreadsheets obscure multi-year adoption patterns across models and regions. Built in Tableau with thorough data cleaning and visual storytelling, this interactive dashboard highlights growth trajectories, regional demand, and key EV adoption trends at a glance.',
    tech_stack: ['Tableau', 'Data Visualization', 'Data Analysis', 'MS Excel'],
    live_url: '#demo-tesla-ev-sales-dashboard',
    repo_url: 'https://github.com/vanyaguppta',
    preview_theme: 'tableau',
    badge: 'Data Analytics',
    sort_order: 2
  },
  {
    slug: 'vanya-portfolio-platform',
    title: 'Personal Brand Website & Full-Stack Portfolio',
    summary:
      'Static portfolios lack dynamic content management, authentication, and verifiable privacy compliance. Engineered with HTML, Tailwind CSS, Node.js, Express, and SQLite, this Render-deployable platform combines an SEO-optimized technical blog, contact storage, SHA-1 & OAuth 2.0 auth, and GDPR cookie consent controls.',
    tech_stack: ['HTML', 'Tailwind CSS', 'Node.js', 'SQLite', 'REST APIs'],
    live_url: '#demo-vanya-portfolio-platform',
    repo_url: 'https://github.com/vanyaguppta',
    preview_theme: 'fullstack',
    badge: 'Full-Stack Web',
    sort_order: 3
  }
];

const seedBlogs = [
  {
    slug: 'smart-india-hackathon-sih-winning-guide',
    title: 'How to Crack Smart India Hackathon (SIH) as a CSE Student: Strategy, Architecture & Pitch Guide',
    meta_title: 'How to Crack Smart India Hackathon (SIH) | Complete Guide by Vanya Gupta',
    meta_description:
      'Practical Smart India Hackathon (SIH) winning guide for CSE students covering problem statement selection, 36-hour full-stack architecture, live demo tips, and jury pitching.',
    keywords:
      'Smart India Hackathon guide, SIH winning tips, CSE hackathon project, hackathon architecture, Vanya Gupta, student developer blog, SIH pitch deck',
    category: 'Hackathons',
    excerpt:
      'Everything our team learned building a real-time route optimizer in 36 hours—from choosing the right problem statement to delivering a calm, metric-driven jury demo.',
    read_time: 7,
    featured: true,
    views: 428,
    created_at: '2026-12-18 10:00:00',
    content_html: `
      <p>Participating in the <strong>Smart India Hackathon (SIH)</strong> is one of the fastest ways for a Computer Science &amp; Engineering student to bridge classroom theory with real-world product engineering. After building <em>SwachhRoute</em> under a tight 36-hour clock, here is the exact playbook that keeps teams focused, shipping, and memorable during jury evaluations.</p>

      <h2>1. Pick a Problem Statement with Measurable Impact</h2>
      <p>Avoid vague problem statements that invite ten identical dashboards. Look for challenges where you can quantify success in concrete numbers: <strong>fuel saved (%)</strong>, <strong>triage latency reduced (ms)</strong>, or <strong>error rate lowered</strong>. Before writing a single line of code, write one sentence defining who uses your product, what bottleneck they face, and what metric proves it works.</p>

      <h2>2. Design a Demo-First System Architecture</h2>
      <p>In a 36-hour hackathon, over-engineering kills momentum. Favor boring, fast-to-ship stacks that your team already knows deeply:</p>
      <ul>
        <li><strong>Backend API:</strong> Python with Flask/FastAPI or Node.js with Express for rapid REST endpoint iteration.</li>
        <li><strong>Database:</strong> SQLite or MongoDB for zero-friction schema evolution during pivots.</li>
        <li><strong>Frontend:</strong> Tailwind CSS paired with responsive components so your live app looks sharp on any projector resolution.</li>
        <li><strong>Fallback Seed Data:</strong> Always ship a realistic simulated dataset so judges see rich charts even if Wi-Fi drops.</li>
      </ul>

      <blockquote>"Judges rarely inspect every microservice—they evaluate clarity of the problem, reliability of the live demo, and feasibility of real-world deployment."</blockquote>

      <h2>3. The 6-Hour Checkpoint Rhythm</h2>
      <p>Split your hackathon into focused milestones instead of coding straight until exhaustion:</p>
      <table>
        <thead>
          <tr><th>Hours</th><th>Milestone</th><th>Deliverable</th></tr>
        </thead>
        <tbody>
          <tr><td>0 – 4</td><td>Discovery &amp; Wireframes</td><td>API contract, schema, clickable flow</td></tr>
          <tr><td>4 – 16</td><td>Core Vertical Slice</td><td>1 end-to-end working user flow deployed live</td></tr>
          <tr><td>16 – 28</td><td>AI/Logic + Polish</td><td>Algorithms, metrics, edge-case handling</td></tr>
          <tr><td>28 – 36</td><td>Pitch &amp; Rehearsal</td><td>Live URL backup, 5-slide deck, Q&amp;A prep</td></tr>
        </tbody>
      </table>

      <h2>4. Craft a Crisp 5-Minute Jury Pitch</h2>
      <p>Spend the first 30 seconds anchoring the pain point, 2.5 minutes walking through the <strong>working live product</strong> (never just Figma mockups), 1 minute explaining technical architecture and scalability, and 1 minute covering cost, privacy, and next-phase rollout.</p>

      <h2>Final Takeaway</h2>
      <p>Hackathons reward cohesive teams that cut scope ruthlessly and deliver one polished end-to-end workflow. Document your SIH build cleanly on GitHub with an architecture diagram—recruiters love seeing verified execution under time pressure.</p>
    `
  },
  {
    slug: 'nodejs-express-sqlite-rest-api-render-guide',
    title: 'Building Production-Ready REST APIs with Node.js, Express & SQLite (Render Deployment Guide)',
    meta_title: 'Node.js, Express & SQLite REST API + Render Deploy Guide | Vanya Gupta',
    meta_description:
      'Step-by-step tutorial on building a fast, secure Node.js Express REST API with SQLite, parameterized queries, health checks, and zero-config Render deployment.',
    keywords:
      'Node.js REST API, Express SQLite tutorial, deploy Node.js on Render, render.yaml example, full-stack portfolio backend, Vanya Gupta blog',
    category: 'Backend & Cloud',
    excerpt:
      'Learn how to structure a clean Express + SQLite backend with parameterized queries, environment variables, health endpoints, and a one-file Render blueprint.',
    read_time: 8,
    featured: true,
    views: 562,
    created_at: '2026-12-10 09:30:00',
    content_html: `
      <p>For personal portfolios, MVPs, hackathons, and university capstone apps, combining <strong>Node.js, Express, and SQLite</strong> delivers remarkable speed and operational simplicity. You skip managing external database credentials while keeping full relational SQL power—and deploying it on <strong>Render</strong> takes less than five minutes.</p>

      <h2>Why SQLite Is Great for Full-Stack Student &amp; MVP Projects</h2>
      <ul>
        <li><strong>Zero external latency:</strong> Queries run in-process against a local file.</li>
        <li><strong>ACID transactions:</strong> Full relational integrity with foreign keys, indexes, and joins.</li>
        <li><strong>Easy portability:</strong> Your entire database is a single <code>.sqlite</code> file you can inspect or back up instantly.</li>
      </ul>

      <h2>Essential Project Layout</h2>
      <pre><code>project-root/
├── server.js          # Express entrypoint &amp; routes
├── src/
│   ├── db.js          # SQLite init, schema &amp; helpers
│   ├── auth.js        # Session &amp; middleware guards
│   └── utils.js       # Validation, hashing &amp; escaping
├── public/            # Compiled Tailwind CSS, JS &amp; SVGs
├── render.yaml        # Render Blueprint configuration
└── package.json</code></pre>

      <h2>1. Always Add a Health Check Endpoint</h2>
      <p>Render monitors your app's health path before routing traffic to a new deploy. Keep it lightweight and database-aware:</p>
      <pre><code>app.get('/api/health', (req, res) =&gt; {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});</code></pre>

      <h2>2. Bind to <code>0.0.0.0</code> and Respect <code>process.env.PORT</code></h2>
      <p>One of the most common deployment bugs is hardcoding port 3000. On Render, always read the injected environment variable and listen on all interfaces:</p>
      <pre><code>const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, '0.0.0.0', () =&gt; {
  console.log(\`Server running on port \${PORT}\`);
});</code></pre>

      <h2>3. Use Parameterized Queries Everywhere</h2>
      <p>Never concatenate user input into SQL strings. Parameterized bindings prevent SQL injection across login forms, search bars, and contact submissions:</p>
      <pre><code>const user = queryOne(
  'SELECT id, name, email, role FROM users WHERE lower(email) = lower(?)',
  [email.trim()]
);</code></pre>

      <h2>4. Add a <code>render.yaml</code> Blueprint</h2>
      <p>Committing a <code>render.yaml</code> file makes your repository genuinely reproducible. Anyone (including interviewers!) can deploy your exact stack with one click on Render using auto-generated session secrets and clean build commands.</p>
    `
  },
  {
    slug: 'top-dsa-patterns-for-swe-internships',
    title: 'Top 10 Data Structures & Algorithms Patterns to Master for Software Engineering Internships',
    meta_title: 'Top 10 DSA Patterns for SWE Internships & Interviews | Vanya Gupta',
    meta_description:
      'Stop grinding random LeetCode questions. Master the 10 high-ROI Data Structures & Algorithms patterns asked in software engineering internship interviews.',
    keywords:
      'DSA patterns, LeetCode internship prep, software engineering interview, sliding window, two pointers, dynamic programming, CSE student guide',
    category: 'Core CS & DSA',
    excerpt:
      'Recognizing recurring problem patterns turns scary interview prompts into structured, solvable templates. Here are the ten patterns I revisit before every coding round.',
    read_time: 6,
    featured: true,
    views: 691,
    created_at: '2026-12-01 11:15:00',
    content_html: `
      <p>Solving 500 random coding questions without a mental framework often feels like memorizing answers to trivia. Once I shifted to <strong>pattern-based practice</strong>, unfamiliar internship assessment problems immediately mapped back to clean, repeatable templates.</p>

      <h2>The 10 Highest-ROI Interview Patterns</h2>
      <ol>
        <li><strong>Sliding Window:</strong> Subarrays or substrings with constraints (longest unique substring, fixed-window sums).</li>
        <li><strong>Two Pointers:</strong> Sorted arrays, pair sums, palindrome checks, and in-place partitioning.</li>
        <li><strong>Fast &amp; Slow Pointers:</strong> Cycle detection in linked lists and finding midpoints in <code>O(1)</code> space.</li>
        <li><strong>Monotonic Stack / Queue:</strong> Next greater element, daily temperatures, largest histogram rectangle.</li>
        <li><strong>Binary Search on Answer:</strong> When the solution space is monotonic (minimum shipping capacity, Koko eating bananas).</li>
        <li><strong>BFS &amp; DFS on Graphs/Grids:</strong> Shortest unweighted path, island counting, cycle checks, topological sort.</li>
        <li><strong>Heap / Top-K Elements:</strong> Scheduling, merging sorted streams, and live medians.</li>
        <li><strong>Backtracking with Pruning:</strong> Subsets, permutations, N-Queens, and word searches.</li>
        <li><strong>Dynamic Programming (State Transitions):</strong> Knapsack, LIS, grid paths, and string edit distance.</li>
        <li><strong>Prefix Sums + Hash Map:</strong> Counting subarrays matching target sums in linear time.</li>
      </ol>

      <h2>Spaced Repetition Beat Marathon Grinding</h2>
      <p>When you crack a tricky problem, log three items: the <strong>pattern tag</strong>, the <strong>exact edge case that tripped you up</strong>, and the <strong>time/space complexity</strong>. Re-attempt it from scratch 3 days later and again 14 days later. That 15-minute habit compounds faster than solving 10 new problems a day.</p>

      <blockquote>"In technical interviews, explaining why you rejected brute force and picked a specific data structure matters just as much as passing the final test case."</blockquote>
    `
  },
  {
    slug: 'fastapi-vs-flask-python-ai-backend-2026',
    title: 'FastAPI vs Flask in 2026: Choosing the Right Python Backend for AI & ML Projects',
    meta_title: 'FastAPI vs Flask in 2026 for AI & ML Backends | Vanya Gupta',
    meta_description:
      'Detailed comparison of FastAPI vs Flask in 2026 covering async performance, Pydantic validation, ML model serving, OpenAPI docs, and when to pick each framework.',
    keywords:
      'FastAPI vs Flask, Python backend 2026, deploy ML model API, FastAPI tutorial, Flask vs FastAPI performance, AI developer blog',
    category: 'AI & ML',
    excerpt:
      'Both Flask and FastAPI shine in Python ecosystems—but they solve slightly different problems. Compare speed, validation, async I/O, and ML serving ergonomics.',
    read_time: 6,
    featured: false,
    views: 319,
    created_at: '2026-11-22 14:20:00',
    content_html: `
      <p>Whenever a CSE student builds an AI or machine learning project—like a symptom classifier or document summarizer—the very next question is: <em>"Should I wrap my model in Flask or FastAPI?"</em> Both are lightweight and production-proven, yet choosing the right one saves hours of boilerplate.</p>

      <h2>Side-by-Side Comparison</h2>
      <table>
        <thead>
          <tr><th>Feature</th><th>Flask</th><th>FastAPI</th></tr>
        </thead>
        <tbody>
          <tr><td>Concurrency Model</td><td>WSGI (sync by default)</td><td>ASGI (native <code>async/await</code>)</td></tr>
          <tr><td>Input Validation</td><td>Manual / Marshmallow</td><td>Built-in Pydantic v2</td></tr>
          <tr><td>API Documentation</td><td>Requires extensions</td><td>Auto-generated Swagger / OpenAPI</td></tr>
          <tr><td>Learning Curve</td><td>Minimal &amp; beginner-friendly</td><td>Slightly steeper (type hints)</td></tr>
          <tr><td>Best Fit</td><td>Hackathons, server-rendered apps</td><td>ML inference APIs, microservices</td></tr>
        </tbody>
      </table>

      <h2>When I Choose FastAPI</h2>
      <p>For <strong>MediScan AI</strong>, FastAPI was a clear winner. Typed request schemas automatically reject malformed payloads before hitting the scikit-learn pipeline, and the auto-generated <code>/docs</code> interface lets frontend teammates test endpoints without writing curl scripts.</p>

      <pre><code>from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class SymptomInput(BaseModel):
    symptoms: list[str]
    age: int

@app.post("/predict")
async def predict(payload: SymptomInput):
    return {"status": "ok", "count": len(payload.symptoms)}</code></pre>

      <h2>When I Still Reach for Flask</h2>
      <p>During hackathons like <strong>SwachhRoute</strong>, Flask shines for rapid Jinja template rendering, ultra-simple prototyping, and huge tutorial coverage. If your project is mostly synchronous CRUD plus a quick map dashboard, Flask gets you live remarkably fast.</p>
    `
  },
  {
    slug: 'deploying-full-stack-apps-aws-render-checklist',
    title: 'Deploying Full-Stack Web Apps on AWS & Render: A Complete Student Developer Checklist',
    meta_title: 'AWS & Render Deployment Checklist for Developers | Vanya Gupta',
    meta_description:
      'Production deployment checklist for full-stack web apps on AWS and Render covering environment secrets, HTTPS, CORS, SEO headers, logs, and cost safety.',
    keywords:
      'deploy full stack app, AWS student checklist, Render deployment guide, web security checklist, SEO deployment checklist, DevOps basics',
    category: 'Backend & Cloud',
    excerpt:
      'Shipping localhost to a real public URL is where engineering truly clicks. Use this practical checklist for secrets, security headers, caching, SEO, and free-tier hygiene.',
    read_time: 5,
    featured: false,
    views: 284,
    created_at: '2026-11-12 08:45:00',
    content_html: `
      <p>Countless impressive student projects stay trapped on <code>localhost:3000</code>. Turning a repository into a fast, secure, search-indexable live website teaches you more about real-world software engineering than another week of isolated tutorials.</p>

      <h2>Pre-Deploy Engineering Checklist</h2>
      <ul>
        <li><strong>Environment Secrets:</strong> Keep API keys, OAuth client secrets, and session signing keys strictly in environment variables—never committed to Git.</li>
        <li><strong>Database Persistence:</strong> Configure proper paths and backups (RDS / Supabase / mounted Render disk) so redeploys don't wipe user data.</li>
        <li><strong>Security Headers:</strong> Enable Helmet, HTTP-only cookies, input validation, and rate limiting on login and contact endpoints.</li>
        <li><strong>Health &amp; Logs:</strong> Expose <code>/api/health</code> and log structured startup errors without leaking stack traces to end users.</li>
      </ul>

      <h2>SEO &amp; Performance Verification</h2>
      <ul>
        <li>Verify unique <code>&lt;title&gt;</code> and <code>&lt;meta name="description"&gt;</code> tags on every route.</li>
        <li>Confirm <code>/sitemap.xml</code> and <code>/robots.txt</code> return HTTP <code>200</code> with valid content types.</li>
        <li>Submit your sitemap inside <strong>Google Search Console</strong> and <strong>Bing Webmaster Tools</strong> immediately after launch.</li>
        <li>Optimize assets (inline/minified SVGs and compiled CSS) so Largest Contentful Paint stays snappy on mobile networks.</li>
      </ul>

      <h2>Cost Safety Tip on AWS</h2>
      <p>Before launching your first EC2 instance or S3 bucket, turn on a <strong>\$1 zero-spend billing alert</strong> in AWS Budgets. It takes two minutes and prevents surprise charges while learning cloud infrastructure.</p>
    `
  },
  {
    slug: 'ml-portfolio-projects-that-impress-recruiters',
    title: 'Practical Machine Learning Portfolio Projects That Actually Impress Technical Recruiters',
    meta_title: 'ML Portfolio Projects That Impress Recruiters | Vanya Gupta',
    meta_description:
      'Skip generic Titanic notebooks. Discover how to design end-to-end machine learning portfolio projects with evaluation metrics, APIs, and clean UIs that stand out.',
    keywords:
      'machine learning portfolio projects, AI projects for resume, CSE resume projects, end-to-end ML project, recruiter tips, Vanya Gupta',
    category: 'AI & ML',
    excerpt:
      'Recruiters see hundreds of identical Iris and Titanic notebooks. Learn how to elevate your ML work into deployed, measurable full-stack applications.',
    read_time: 6,
    featured: false,
    views: 374,
    created_at: '2026-11-02 16:00:00',
    content_html: `
      <p>A Jupyter notebook sitting in a GitHub repo rarely communicates engineering maturity on its own. What truly separates top student resumes is shipping <strong>end-to-end machine learning systems</strong>—where data preprocessing, model evaluation, REST serving, and user experience all work together.</p>

      <h2>What Makes an ML Project Stand Out?</h2>
      <ul>
        <li><strong>Clear Baseline Comparison:</strong> Show why your tuned model beats a simple heuristic or logistic regression baseline.</li>
        <li><strong>Meaningful Metrics:</strong> Use precision/recall, F1-score, or calibration plots when accuracy misleads on imbalanced datasets.</li>
        <li><strong>Interactive Inference UI:</strong> Let a recruiter type a real query, upload a sample, and receive a fast prediction in the browser.</li>
        <li><strong>Honest Limitations:</strong> Document dataset bias, edge cases, and latency trade-offs right in your README.</li>
      </ul>

      <h2>3 Strong Project Archetypes</h2>
      <ol>
        <li><strong>Intelligent Triage or Screening Tool:</strong> Domain-specific classification with confidence thresholds and explainable top features.</li>
        <li><strong>Hybrid Semantic Search / RAG Assistant:</strong> Combine keyword search with vector embeddings over your own curated notes or docs.</li>
        <li><strong>Forecasting + Optimization Pipeline:</strong> Pair time-series demand prediction with route or schedule optimization for tangible ROI.</li>
      </ol>

      <p>Start small, deploy early, and include a crisp 60-second GIF or live demo link at the top of your README. Showing how you think about <em>production reliability</em> makes every technical interview conversation far richer.</p>
    `
  }
];

module.exports = { seedProjects, seedBlogs };
