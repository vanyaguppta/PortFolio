(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Toast Notifications ----------
  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    const colorMap = {
      success: 'bg-emerald-600 text-white border-emerald-500',
      error: 'bg-rose-600 text-white border-rose-500',
      info: 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-700'
    };
    toast.className = `toast-item pointer-events-auto px-4 py-2.5 rounded-xl text-xs font-semibold border shadow-xl ${colorMap[type] || colorMap.info}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  // ---------- Theme Toggle ----------
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const root = document.documentElement;
      const isDark = root.classList.toggle('dark');
      try {
        localStorage.setItem('vg_theme', isDark ? 'dark' : 'light');
      } catch (_) {}
      showToast(`Switched to ${isDark ? 'dark' : 'light'} mode`, 'info');
    });
  }

  // ---------- Mobile Menu ----------
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.classList.toggle('hidden');
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Scroll Progress Bar & Animated Timeline ----------
  const progressBar = document.getElementById('scroll-progress');
  const timelineWrap = document.getElementById('timeline-wrapper');
  const timelineFill = document.getElementById('timeline-progress');

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (timelineWrap && timelineFill) {
      const rect = timelineWrap.getBoundingClientRect();
      const viewH = window.innerHeight;
      const total = rect.height;
      const progressed = Math.max(0, Math.min(total, viewH * 0.72 - rect.top));
      timelineFill.style.height = `${Math.min(100, (progressed / Math.max(1, total)) * 100)}%`;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Reveal on Scroll (IntersectionObserver) ----------
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length > 0 && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // ---------- Active Nav Scroll Spy ----------
  const navLinks = document.querySelectorAll('[data-nav-section]');
  if (navLinks.length > 0 && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('data-nav-section') === id);
              link.classList.toggle('text-slate-900', link.getAttribute('data-nav-section') === id);
              link.classList.toggle('dark:text-white', link.getAttribute('data-nav-section') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    navLinks.forEach((link) => {
      const target = document.getElementById(link.getAttribute('data-nav-section'));
      if (target) spy.observe(target);
    });
  }

  // ---------- Spotlight Card Mouse Tracking ----------
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // ---------- Hero Interactive Neural-Grid Canvas ----------
  const canvas = document.getElementById('hero-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -999, y: -999 };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(42, Math.max(18, Math.floor(width / 34)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.2
      }));
    }

    canvas.parentElement.addEventListener('pointermove', (e) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener('pointerleave', () => {
      mouse.x = -999;
      mouse.y = -999;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const dotColor = isDark ? 'rgba(129, 140, 248, 0.55)' : 'rgba(79, 70, 229, 0.35)';
      const lineRGB = isDark ? '129, 140, 248' : '79, 70, 229';

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 130) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (md < 160) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - md / 160) * 0.3})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    requestAnimationFrame(draw);
  }

  // ---------- Hero Typing Snippet ----------
  const typingEl = document.getElementById('typing-role');
  if (typingEl && !prefersReducedMotion) {
    const phrases = [
      'Shipping full-stack web apps',
      'Training practical ML models',
      'Deploying APIs on AWS & Render',
      'Cracking DSA & system design'
    ];
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;

    setInterval(() => {
      const current = phrases[pIdx];
      if (!deleting) {
        cIdx += 1;
        typingEl.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) deleting = true;
      } else {
        cIdx -= 1;
        typingEl.textContent = current.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
        }
      }
    }, 85);
  }

  // ---------- Modals (Demo, Resume, Cookie) ----------
  function openModal(id) {
    const dlg = document.getElementById(id);
    if (dlg && typeof dlg.showModal === 'function' && !dlg.open) {
      dlg.showModal();
    }
  }
  function closeModal(id) {
    const dlg = document.getElementById(id);
    if (dlg && dlg.open) dlg.close();
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
  });

  document.querySelectorAll('dialog.app-modal').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  // Live Demo preview modal
  document.querySelectorAll('[data-open-demo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('demo-modal-title').textContent = btn.dataset.demoTitle || '';
      document.getElementById('demo-modal-summary').textContent = btn.dataset.demoSummary || '';
      document.getElementById('demo-modal-slug').textContent = btn.dataset.openDemo || '';
      document.getElementById('demo-modal-stack').textContent = btn.dataset.demoStack || '';
      document.getElementById('demo-modal-repo').setAttribute('href', btn.dataset.demoRepo || '#');
      openModal('demo-modal');
    });
  });

  // Resume modal trigger & print button
  const openResumeBtn = document.getElementById('open-resume-modal');
  if (openResumeBtn) {
    openResumeBtn.addEventListener('click', () => openModal('resume-modal'));
  }

  const printResumeBtn = document.getElementById('print-resume-btn');
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      const dlg = document.getElementById('resume-modal');
      if (dlg && !dlg.open) dlg.showModal();
      window.print();
    });
  }

  // ---------- Copy to Clipboard ----------
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(text);
        showToast('Copied to clipboard!', 'success');
      } catch (_) {
        showToast(text, 'info');
      }
    });
  });

  // ---------- Blog Dynamic Table of Contents + Code Copy ----------
  const articleEl = document.getElementById('article-content');
  const tocBox = document.getElementById('blog-toc-box');
  const tocList = document.getElementById('blog-toc-list');
  if (articleEl && tocBox && tocList) {
    const headings = articleEl.querySelectorAll('h2');
    if (headings.length >= 2) {
      headings.forEach((h, i) => {
        const id = h.id || `section-${i + 1}`;
        h.id = id;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${id}`;
        a.textContent = h.textContent;
        a.className = 'hover:text-brand-600 dark:hover:text-brand-400 transition';
        li.appendChild(a);
        tocList.appendChild(li);
      });
      tocBox.classList.remove('hidden');
    }

    articleEl.querySelectorAll('pre').forEach((pre) => {
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.textContent = 'Copy';
      copyBtn.className = 'absolute top-2.5 right-2.5 px-2 py-1 rounded-md text-[10px] font-mono bg-white/10 hover:bg-white/20 text-slate-200 transition';
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(pre.querySelector('code')?.textContent || pre.textContent);
          copyBtn.textContent = 'Copied!';
          setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1500);
        } catch (_) {}
      });
      pre.appendChild(copyBtn);
    });
  }

  // ---------- Bookmark Toggle ----------
  const bookmarkBtn = document.getElementById('bookmark-btn');
  if (bookmarkBtn) {
    bookmarkBtn.addEventListener('click', async () => {
      const blogId = bookmarkBtn.dataset.blogId;
      const res = await fetch(`/api/bookmarks/${blogId}`, { method: 'POST' });
      if (res.status === 401) {
        showToast('Please sign in to bookmark articles.', 'info');
        setTimeout(() => {
          window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
        }, 700);
        return;
      }
      const data = await res.json();
      if (res.ok) {
        bookmarkBtn.dataset.bookmarked = data.bookmarked ? '1' : '0';
        bookmarkBtn.textContent = data.bookmarked ? '★ Bookmarked' : '☆ Bookmark';
        showToast(data.bookmarked ? 'Article saved to your dashboard!' : 'Bookmark removed.', 'success');
      }
    });
  }

  // ---------- GDPR Cookie Consent Banner & Preferences ----------
  const CONSENT_KEY = 'vg_cookie_consent';
  const banner = document.getElementById('cookie-banner');
  const openPrefsBtn = document.getElementById('open-cookie-prefs-btn');
  const prefToggle = document.getElementById('cookie-toggle-preferences');
  const analyticsToggle = document.getElementById('cookie-toggle-analytics');

  function getSavedConsent() {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  async function saveConsent({ preferences, analytics }) {
    const existing = getSavedConsent();
    const consentId = existing?.consentId || `cns_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    const payload = {
      consentId,
      necessary: true,
      preferences: Boolean(preferences),
      analytics: Boolean(analytics),
      policyVersion: '1.0',
      savedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
    } catch (_) {}
    if (banner) banner.classList.add('hidden');
    closeModal('cookie-modal');
    try {
      await fetch('/api/cookies/consent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (_) {}
    showToast('Cookie preferences saved.', 'success');
  }

  const savedConsent = getSavedConsent();
  if (!savedConsent && banner) {
    setTimeout(() => banner.classList.remove('hidden'), 500);
  }
  if (savedConsent && prefToggle && analyticsToggle) {
    prefToggle.checked = Boolean(savedConsent.preferences);
    analyticsToggle.checked = Boolean(savedConsent.analytics);
  }

  document.getElementById('cookie-accept-all')?.addEventListener('click', () => saveConsent({ preferences: true, analytics: true }));
  document.getElementById('cookie-modal-accept-all')?.addEventListener('click', () => saveConsent({ preferences: true, analytics: true }));
  document.getElementById('cookie-reject-optional')?.addEventListener('click', () => saveConsent({ preferences: false, analytics: false }));
  document.getElementById('cookie-customize-btn')?.addEventListener('click', () => openModal('cookie-modal'));
  document.getElementById('cookie-save-custom')?.addEventListener('click', () =>
    saveConsent({
      preferences: prefToggle?.checked ?? true,
      analytics: analyticsToggle?.checked ?? false
    })
  );
  openPrefsBtn?.addEventListener('click', () => openModal('cookie-modal'));
  document.querySelectorAll('[data-open-cookie-prefs]').forEach((btn) => {
    btn.addEventListener('click', () => openModal('cookie-modal'));
  });

  // ---------- Form Feedback Helper ----------
  function setFeedback(el, message, isError) {
    if (!el) return;
    el.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-700', 'border-emerald-200', 'bg-rose-50', 'text-rose-700', 'border-rose-200', 'dark:bg-emerald-950/50', 'dark:text-emerald-300', 'dark:bg-rose-950/50', 'dark:text-rose-300', 'border');
    if (isError) {
      el.classList.add('border', 'bg-rose-50', 'text-rose-700', 'border-rose-200', 'dark:bg-rose-950/50', 'dark:text-rose-300');
    } else {
      el.classList.add('border', 'bg-emerald-50', 'text-emerald-700', 'border-emerald-200', 'dark:bg-emerald-950/50', 'dark:text-emerald-300');
    }
    el.textContent = message;
  }

  // ---------- Contact Form ----------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = document.getElementById('contact-feedback');
      const btn = document.getElementById('contact-submit-btn');
      const fd = new FormData(contactForm);
      btn.disabled = true;
      btn.textContent = 'Sending...';
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(fd.entries()))
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Could not send message.');
        setFeedback(fb, data.message || 'Message received! I will reply soon.', false);
        showToast('Message sent successfully!', 'success');
        contactForm.reset();
      } catch (err) {
        setFeedback(fb, err.message, true);
      } finally {
        btn.disabled = false;
        btn.textContent = 'Send Message';
      }
    });
  }

  // ---------- Login Form ----------
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = document.getElementById('login-feedback');
      const fd = new FormData(loginForm);
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(fd.entries()))
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Invalid credentials.');
        setFeedback(fb, 'Signed in! Redirecting...', false);
        window.location.href = data.redirect || '/dashboard';
      } catch (err) {
        setFeedback(fb, err.message, true);
      }
    });
  }

  // ---------- Register Form ----------
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = document.getElementById('register-feedback');
      const fd = new FormData(registerForm);
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(fd.entries()))
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Registration failed.');
        setFeedback(fb, 'Account created! Redirecting to dashboard...', false);
        window.location.href = data.redirect || '/dashboard';
      } catch (err) {
        setFeedback(fb, err.message, true);
      }
    });
  }

  // ---------- Logout ----------
  document.getElementById('logout-btn')?.addEventListener('click', async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/';
  });

  // ---------- User Profile Update & Account Deletion ----------
  const profileForm = document.getElementById('profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = document.getElementById('profile-feedback');
      const fd = new FormData(profileForm);
      try {
        const res = await fetch('/api/user/profile', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(fd.entries()))
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Update failed.');
        setFeedback(fb, 'Profile updated successfully.', false);
        showToast('Profile saved!', 'success');
      } catch (err) {
        setFeedback(fb, err.message, true);
      }
    });
  }

  document.getElementById('delete-account-btn')?.addEventListener('click', async () => {
    if (!window.confirm('Permanently delete your account and all associated personal data under GDPR Art. 17? This cannot be undone.')) return;
    const res = await fetch('/api/user/account', { method: 'DELETE' });
    if (res.ok) {
      showToast('Account permanently deleted.', 'info');
      window.location.href = '/';
    } else {
      const data = await res.json();
      showToast(data.error || 'Could not delete account.', 'error');
    }
  });

  // ---------- Admin Dashboard Tabs & Actions ----------
  const adminTabs = document.querySelectorAll('[data-admin-tab]');
  const adminPanels = document.querySelectorAll('[data-admin-panel]');
  adminTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const name = tab.dataset.adminTab;
      adminTabs.forEach((t) => {
        const active = t.dataset.adminTab === name;
        t.classList.toggle('bg-brand-600', active);
        t.classList.toggle('text-white', active);
        t.classList.toggle('border', !active);
      });
      adminPanels.forEach((p) => {
        p.classList.toggle('hidden', p.dataset.adminPanel !== name);
      });
    });
  });

  document.querySelectorAll('[data-delete-user]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!window.confirm('Delete this user account?')) return;
      const res = await fetch(`/api/admin/users/${btn.dataset.deleteUser}`, { method: 'DELETE' });
      if (res.ok) window.location.reload();
      else showToast('Failed to delete user.', 'error');
    });
  });

  document.querySelectorAll('[data-mark-contact]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const res = await fetch(`/api/admin/contacts/${btn.dataset.markContact}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: btn.dataset.status })
      });
      if (res.ok) window.location.reload();
    });
  });

  document.querySelectorAll('[data-delete-contact]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!window.confirm('Delete this message?')) return;
      const res = await fetch(`/api/admin/contacts/${btn.dataset.deleteContact}`, { method: 'DELETE' });
      if (res.ok) window.location.reload();
    });
  });

  document.querySelectorAll('[data-delete-blog]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!window.confirm('Delete this blog post?')) return;
      const res = await fetch(`/api/admin/blogs/${btn.dataset.deleteBlog}`, { method: 'DELETE' });
      if (res.ok) window.location.reload();
    });
  });

  const adminBlogForm = document.getElementById('admin-blog-form');
  if (adminBlogForm) {
    adminBlogForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = document.getElementById('admin-blog-feedback');
      const fd = new FormData(adminBlogForm);
      try {
        const res = await fetch('/api/admin/blogs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(fd.entries()))
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Could not publish blog.');
        setFeedback(fb, 'Published! Reloading...', false);
        setTimeout(() => window.location.reload(), 600);
      } catch (err) {
        setFeedback(fb, err.message, true);
      }
    });
  }
})();
