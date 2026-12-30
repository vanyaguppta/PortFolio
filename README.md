# Vanya Gupta — Personal Brand Website & Full-Stack Portfolio

A production-ready, **SEO-optimized**, **Render-deployable** personal brand website built for **Vanya Gupta** (Computer Science & Engineering Student | Full-Stack & AI Developer).

## Tech Stack
- **Frontend:** Semantic HTML5, Tailwind CSS (compiled locally), Vanilla JavaScript, Custom SVG Brand Logo & Project Previews
- **Backend:** Node.js, Express, SQLite (`sql.js` — pure WASM SQLite persisted to disk with zero native build issues)
- **Authentication:** Email/Password (**SHA-1** hashed in SQLite as requested) + **OAuth 2.0** (Google & GitHub Authorization Code flow with CSRF `state`, plus built-in sandbox consent flow when OAuth keys aren't set)
- **Security:** Helmet headers, HMAC-SHA256 signed HTTP-only session cookies, parameterized SQL queries, HTML escaping, rate limiting

## Default Credentials
- **Admin Dashboard (`/admin`):** `admin@gmail.com` / `admin@123`
- **User Registration (`/register`):** Collects Name, Email, Contact, Address, Password (saved as SHA-1 hash in SQLite)

## Key Features
- Sticky Glass Navbar with custom `VG` SVG logo, smooth-scroll links, scroll-spy, and Light/Dark Mode toggle
- Interactive Hero with neural-grid canvas, typing role card, View Projects & Download Resume CTAs, social links
- 4 Featured Project cards with custom UI preview artwork, tech stack pills, Live Demo modal & GitHub Repo links
- Categorized Technical Skills grid (NO percentage bars)
- Vertical animated Experience, Hackathons & Achievements timeline
- About Me + `#resume` preview/print-to-PDF modal & downloadable resume copy
- **6 High-Traffic SEO Blog Articles** (SSR at `/blog` and `/blog/:slug` with Table of Contents, code copy buttons, `BlogPosting` & `BreadcrumbList` JSON-LD)
- **Google & Bing SEO Ready:** Meta title/description/keywords, Open Graph, Twitter Card, canonical URLs, dynamic `/sitemap.xml`, `/robots.txt` (allow all bots), `/manifest.webmanifest`
- **Legal & GDPR:** `/terms`, `/privacy`, `/cookies`, `/gdpr`, Cookie Consent Banner & Preferences Modal (persisted in SQLite audit log), GDPR JSON data export & account deletion
- **Contact Form:** Saves inquiries straight to SQLite and displays them inside the Admin and User dashboards

## Local Development
```bash
npm install
npm run build:css
npm start
```
Open `http://localhost:3000`.

## Deploying on Render
1. Push this repository to GitHub.
2. On Render, choose **New + → Blueprint** (it automatically reads `render.yaml`) **or** create a **Web Service**:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Optional Environment Variables:
   - `APP_URL` — your Render URL (e.g., `https://vanya-gupta-portfolio.onrender.com`)
   - `SESSION_SECRET` — auto-generated via `render.yaml`
   - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` — for live OAuth 2.0
   - `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` — for Search Console & Bing Webmaster Tools
   - `DB_PATH` — set to a mounted Render Persistent Disk path (e.g., `/var/data/vanya_portfolio.sqlite`) for persistent storage across deploys
   - `CONTACT_TO_EMAIL` — destination inbox for contact form submissions (defaults to `vanyaguppta@gmail.com`)
   - **Email Delivery (choose one):**
     - **Option A — Gmail SMTP (best for local testing):** set `SMTP_USER=vanyaguppta@gmail.com` and `SMTP_PASS=<16-char Google App Password>` (turn on 2-Step Verification in Google Account → Security → App passwords).
     - **Option B — Resend API (recommended on Render):** set `RESEND_API_KEY=<your key>` (uses HTTPS port 443, never blocked by cloud firewalls).
