/**
 * DAVID TIMOTEUS — ARCHITECTURAL EDITORIAL PORTFOLIO ENGINE
 * Powers:
 *  1. Custom Magnetic Cursor & Top Scroll Progress Bar
 *  2. Mobile Navigation Drawer & Active Section Scroll-Spy
 *  3. Crimson Editorial Theme Switcher (Obsidian / Velvet / Swiss Paper)
 *  4. Interactive Project Accordion Ledger
 *  5. Interactive Split-Stage Certificate Inspector + Fullscreen Zoom Modal
 *  6. Single-Column ATS CV Modal (Bilingual EN/ID + Direct A4 Print)
 *  7. Live GitHub Repository Telemetry Strip (@DavidTimoteus)
 */

(function () {
  'use strict';

  /* ==========================================================================
     0. MODAL ACCESSIBILITY CONTROLLER (focus trap, inert, focus restore)
     ========================================================================== */
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';
  let lastFocusedElement = null;

  function backgroundRegions() {
    return [
      document.getElementById('main-content'),
      document.querySelector('.topbar'),
      document.querySelector('.ed-footer'),
    ].filter(Boolean);
  }

  function activateModal(overlay) {
    if (!overlay) return;
    lastFocusedElement = document.activeElement;
    overlay.classList.add('is-open');
    document.body.classList.add('has-modal');
    backgroundRegions().forEach((el) => { el.inert = true; });
    const target = overlay.querySelector(FOCUSABLE);
    if (target) target.focus();
  }

  function deactivateModal(overlay) {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    document.body.classList.remove('has-modal');
    backgroundRegions().forEach((el) => { el.inert = false; });
    if (lastFocusedElement && document.contains(lastFocusedElement)) lastFocusedElement.focus();
  }

  function trapFocus(e, overlay) {
    const items = Array.from(overlay.querySelectorAll(FOCUSABLE))
      .filter((el) => !el.hasAttribute('hidden') && el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[ch]);
  }

  /* ==========================================================================
     1. SCROLL PROGRESS LINE & ACTIVE SECTION SCROLL-SPY
     ========================================================================== */
  const topbar = document.querySelector('.topbar');
  const scrollLine = document.getElementById('scroll-line');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (topbar) {
      topbar.classList.toggle('is-scrolled', scrollTop > 48);
    }
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollLine && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      scrollLine.style.width = pct.toFixed(2) + '%';
    }

    const triggerY = scrollTop + 180;
    let activeSectionId = null;
    for (const sec of sections) {
      if (sec.offsetTop <= triggerY) {
        activeSectionId = '#' + sec.id;
      }
    }
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === activeSectionId;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ==========================================================================
     3. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const burgerBtn = document.getElementById('burger-btn');
  const navLinksList = document.getElementById('nav-links');

  if (burgerBtn && navLinksList) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = navLinksList.classList.toggle('is-open');
      burgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinksList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinksList.classList.remove('is-open');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ==========================================================================
     4. EXPLICIT THEME SELECTOR (menu dengan 3 opsi)
     ========================================================================== */
  const themes = [
    { id: 'obsidian-crimson', label: 'Obsidian Crimson' },
    { id: 'velvet-crimson', label: 'Velvet Crimson' },
    { id: 'swiss-red', label: 'Swiss Paper & Red' },
  ];
  const themeSwitchBtn = document.getElementById('theme-switch-btn');
  const themeLabel = document.getElementById('theme-label');
  const themeMenu = document.getElementById('theme-menu');
  const themeMenuItems = Array.from(document.querySelectorAll('[data-theme-id]'));

  function applyTheme(themeId, persist) {
    const theme = themes.find((t) => t.id === themeId) || themes[0];
    document.documentElement.setAttribute('data-theme', theme.id);
    if (themeLabel) themeLabel.textContent = theme.label;
    themeMenuItems.forEach((item) => {
      item.setAttribute('aria-checked', String(item.getAttribute('data-theme-id') === theme.id));
    });
    if (persist) {
      try {
        localStorage.setItem('dt_editorial_theme', theme.id);
      } catch (_) {
        /* localStorage tidak tersedia; tema tetap diterapkan untuk sesi ini. */
      }
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('dt_editorial_theme');
  } catch (_) {
    /* localStorage tidak tersedia; gunakan tema default. */
  }
  applyTheme(savedTheme || themes[0].id, false);

  function setThemeMenuOpen(open) {
    if (!themeMenu || !themeSwitchBtn) return;
    themeMenu.hidden = !open;
    themeSwitchBtn.setAttribute('aria-expanded', String(open));
    if (open && themeMenuItems[0]) themeMenuItems[0].focus();
  }

  if (themeSwitchBtn) {
    themeSwitchBtn.addEventListener('click', () => {
      setThemeMenuOpen(themeMenu ? themeMenu.hidden : false);
    });
  }
  themeMenuItems.forEach((item) => {
    item.addEventListener('click', () => {
      applyTheme(item.getAttribute('data-theme-id'), true);
      setThemeMenuOpen(false);
      if (themeSwitchBtn) themeSwitchBtn.focus();
    });
  });
  if (themeMenu) {
    themeMenu.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      const idx = themeMenuItems.indexOf(document.activeElement);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const next = themeMenuItems[(idx + step + themeMenuItems.length) % themeMenuItems.length];
      if (next) next.focus();
    });
  }
  document.addEventListener('click', (e) => {
    if (themeMenu && !themeMenu.hidden && !e.target.closest('.theme-picker')) {
      setThemeMenuOpen(false);
    }
  });

  /* ==========================================================================
     5. INTERACTIVE PROJECT ACCORDION LEDGER
     ========================================================================== */
  const accordionItems = Array.from(document.querySelectorAll('.project-accordion-item'));

  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.project-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isAlreadyOpen = item.classList.contains('is-open');

      // Toggle clicked item smoothly
      item.classList.toggle('is-open', !isAlreadyOpen);
      trigger.setAttribute('aria-expanded', String(!isAlreadyOpen));
    });
  });

  /* ==========================================================================
     6. INTERACTIVE SPLIT-STAGE CERTIFICATE INSPECTOR + ZOOM MODAL
     ========================================================================== */
  const CERTIFICATES =
    (globalThis.DT_SITE_DATA && globalThis.DT_SITE_DATA.certifications) || {};

  const certSelectorBtns = Array.from(document.querySelectorAll('.cert-selector-btn'));
  const certStageIssuer = document.getElementById('cert-stage-issuer');
  const certStageTitle = document.getElementById('cert-stage-title');
  const certStageReg = document.getElementById('cert-stage-reg');
  const certPageTabs = document.getElementById('cert-page-tabs');
  const certStageImg = document.getElementById('cert-stage-img');
  const certStageDesc = document.getElementById('cert-stage-desc');

  let activeCertKey = 'bnsp';
  let activePageIdx = 0;

  function renderCertificateStage(certKey, pageIndex = 0) {
    const cert = CERTIFICATES[certKey];
    if (!cert) return;
    activeCertKey = certKey;
    activePageIdx = pageIndex;

    if (certStageIssuer) certStageIssuer.textContent = cert.issuer;
    if (certStageTitle) certStageTitle.textContent = cert.title;
    if (certStageReg) certStageReg.textContent = cert.reg;
    if (certStageDesc) certStageDesc.textContent = cert.desc;

    if (certStageImg && cert.pages[pageIndex]) {
      certStageImg.style.opacity = '0.25';
      setTimeout(() => {
        certStageImg.src = cert.pages[pageIndex].src;
        certStageImg.alt = `${cert.title} — ${cert.pages[pageIndex].label}`;
        certStageImg.style.opacity = '1';
      }, 90);
    }

    if (certPageTabs) {
      certPageTabs.innerHTML = cert.pages
        .map(
          (p, idx) =>
            `<button type="button" class="cert-page-tab ${idx === pageIndex ? 'is-active' : ''}" data-page-index="${idx}">${p.label}</button>`
        )
        .join('');

      certPageTabs.querySelectorAll('.cert-page-tab').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          const idx = Number(tabBtn.getAttribute('data-page-index')) || 0;
          renderCertificateStage(activeCertKey, idx);
        });
      });
    }
  }

  certSelectorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-cert-id');
      if (!id) return;

      certSelectorBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });

      renderCertificateStage(id, 0);

      // On mobile screens, scroll gently to the preview stage so the user sees the change immediately
      if (window.innerWidth <= 1024) {
        const stageEl = document.getElementById('cert-stage');
        if (stageEl) {
          stageEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    });
  });

  // Fullscreen Zoom Modal
  const zoomModalOverlay = document.getElementById('zoom-modal-overlay');
  const zoomModalImg = document.getElementById('zoom-modal-img');
  const zoomModalCaption = document.getElementById('zoom-modal-caption');
  const zoomModalClose = document.getElementById('zoom-modal-close');
  const certZoomTrigger = document.getElementById('cert-zoom-trigger');
  const certZoomBtn = document.getElementById('cert-zoom-btn');

  function openZoomModal() {
    const cert = CERTIFICATES[activeCertKey];
    if (!cert || !zoomModalOverlay || !zoomModalImg) return;
    const page = cert.pages[activePageIdx] || cert.pages[0];
    zoomModalImg.src = page.src;
    if (zoomModalCaption) {
      zoomModalCaption.textContent = `${cert.title} (${page.label})`;
    }
    activateModal(zoomModalOverlay);
  }

  function closeZoomModal() {
    if (!zoomModalOverlay) return;
    deactivateModal(zoomModalOverlay);
  }

  if (certZoomTrigger) certZoomTrigger.addEventListener('click', openZoomModal);
  if (certZoomBtn) certZoomBtn.addEventListener('click', openZoomModal);
  if (zoomModalClose) zoomModalClose.addEventListener('click', closeZoomModal);
  if (zoomModalOverlay) {
    zoomModalOverlay.addEventListener('click', (e) => {
      if (e.target === zoomModalOverlay) closeZoomModal();
    });
  }

  /* ==========================================================================
     7. ATS CV MODAL (ENGLISH & INDONESIAN SWITCH + DIRECT PRINT)
     ========================================================================== */
  const atsModalOverlay = document.getElementById('ats-modal-overlay');
  const openAtsBtns = document.querySelectorAll('[data-open-ats]');
  const closeAtsBtns = document.querySelectorAll('[data-close-ats]');
  const atsLangBtns = document.querySelectorAll('[data-ats-lang]');
  const atsSheetEn = document.getElementById('ats-sheet-en');
  const atsSheetId = document.getElementById('ats-sheet-id');
  const atsPrintBtn = document.getElementById('ats-print-btn');

  function openAtsModal() {
    if (!atsModalOverlay) return;
    activateModal(atsModalOverlay);
  }

  function closeAtsModal() {
    if (!atsModalOverlay) return;
    deactivateModal(atsModalOverlay);
  }

  openAtsBtns.forEach((btn) => btn.addEventListener('click', openAtsModal));
  closeAtsBtns.forEach((btn) => btn.addEventListener('click', closeAtsModal));

  if (atsModalOverlay) {
    atsModalOverlay.addEventListener('click', (e) => {
      if (e.target === atsModalOverlay) closeAtsModal();
    });
  }

  atsLangBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-ats-lang');
      atsLangBtns.forEach((b) => {
        b.classList.toggle('action-btn--primary', b === btn);
      });
      if (atsSheetEn && atsSheetId) {
        atsSheetEn.classList.toggle('is-hidden', lang !== 'en');
        atsSheetId.classList.toggle('is-hidden', lang !== 'id');
      }
    });
  });

  if (atsPrintBtn) {
    atsPrintBtn.addEventListener('click', () => {
      window.print();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAtsModal();
      closeZoomModal();
    }
  });

  /* ==========================================================================
     8. LIVE GITHUB REPOSITORIES TELEMETRY (@DavidTimoteus)
     ========================================================================== */
  const FALLBACK_REPOS =
    (globalThis.DT_SITE_DATA && globalThis.DT_SITE_DATA.repositories) || [];

  const repoContainer = document.getElementById('github-repos-container');
  const ghSyncStatus = document.getElementById('gh-sync-status');

  function renderRepos(repos) {
    if (!repoContainer) return;
    repoContainer.innerHTML = repos
      .slice(0, 6)
      .map(
        (r) => `
        <a href="${escapeHtml(r.html_url)}" target="_blank" rel="noopener noreferrer" class="repo-cell spotlight-surface">
          <div>
            <div class="repo-cell-head">
              <strong class="repo-name">${escapeHtml(r.name)}</strong>
              <span class="repo-arrow" aria-hidden="true">↗</span>
            </div>
            <p class="repo-desc">${escapeHtml(
              r.description ||
              'Repositori pengembangan perangkat lunak oleh David Timoteus.'
            )}</p>
          </div>
          <div class="repo-meta">
            <span>● ${escapeHtml(r.language || 'Code')}</span>
            <span>${escapeHtml(r.updated || 'Verified')}</span>
          </div>
        </a>
      `
      )
      .join('');
  }

  renderRepos(FALLBACK_REPOS);

  let ghLoaded = false;
  function loadGithubRepos() {
    if (ghLoaded) return;
    ghLoaded = true;
    fetch('https://api.github.com/users/DavidTimoteus/repos?sort=updated&per_page=8')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('GitHub API status ' + res.status))))
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) return;
        const mapped = data
          .filter((d) => !d.fork)
          .slice(0, 6)
          .map((d) => ({
            name: d.name,
            description:
              d.description ||
              (FALLBACK_REPOS.find((f) => f.name.toLowerCase() === d.name.toLowerCase()) || {}).description ||
              'Repositori publik pada akun GitHub @DavidTimoteus.',
            language: d.language || 'Full-Stack',
            updated: new Date(d.updated_at).toLocaleDateString('id-ID', {
              month: 'short',
              year: 'numeric',
            }),
            html_url: d.html_url,
          }));
        if (mapped.length > 0) {
          renderRepos(mapped);
          if (ghSyncStatus) ghSyncStatus.textContent = 'Tersinkronisasi langsung dengan GitHub API';
        }
      })
      .catch(() => {
        if (ghSyncStatus) ghSyncStatus.textContent = 'Menampilkan arsip repositori terverifikasi';
      });
  }

  if ('IntersectionObserver' in window && repoContainer) {
    const repoObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadGithubRepos();
          repoObserver.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );
    repoObserver.observe(repoContainer);
  } else {
    loadGithubRepos();
  }

  /* ==========================================================================
     9. CLIPBOARD COPY & SCROLL REVEAL OBSERVER
     ========================================================================== */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(() => {
          showToast(`Tersalin: ${val}`);
        });
      }
    });
  });

  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ==========================================================================
     10. AWARD WEB CRAFT MOTION ENGINE
     - Cursor-Tracked Surface Spotlights (Aceternity / HorizonX)
     - Masked Hero Typography Reveal & Animated Telemetry Count-Up (60fps.design)
     - Sliding Project Filter Glider (Transitions.dev)
     - Live WIB Real-Time Clock (Footer.design)
     - Searchable Command Palette Modal (⌘K / Ctrl+K)
     ========================================================================== */

  // 10A. Cursor-Tracked Spotlights (event delegation supports dynamic repo cells)
  if (isFinePointer) {
    document.addEventListener(
      'pointermove',
      (e) => {
        const surface = e.target.closest('.spotlight-surface');
        if (!surface) return;
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
        surface.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );
  }

  // 10B. Immediate Above-the-Fold Hero Reveal
  const heroDisplay = document.querySelector('.hero-display');
  if (heroDisplay) {
    requestAnimationFrame(() => {
      heroDisplay.classList.add('is-visible');
    });
  }

  // 10C. Animated Metric Count-Up Telemetry
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const countEls = Array.from(document.querySelectorAll('[data-count-target]'));

  function animateCounter(el) {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const targetVal = parseFloat(el.getAttribute('data-count-target'));
    const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
    const sep = el.getAttribute('data-count-sep') || '';

    if (Number.isNaN(targetVal) || prefersReducedMotion) return;

    const duration = 1100;
    const startTime = performance.now();

    function formatValue(num) {
      const fixed = num.toFixed(decimals);
      if (!sep) return fixed;
      const parts = fixed.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, sep);
      return parts.join('.');
    }

    function frame(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3); // EaseOutCubic
      el.textContent = formatValue(targetVal * eased);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = formatValue(targetVal);
      }
    }
    requestAnimationFrame(frame);
  }

  if (countEls.length > 0 && 'IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    countEls.forEach((el) => countObserver.observe(el));
  }

  // 10D. Interactive Project Filter Pills + Sliding Puck Glider
  const filterPillsWrap = document.getElementById('project-filter-pills');
  const filterGlider = document.getElementById('filter-glider');
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill-btn'));
  const filterCountEl = document.getElementById('filter-result-count');

  function positionFilterGlider(activeBtn) {
    if (!filterGlider || !activeBtn || !filterPillsWrap) return;
    filterGlider.style.width = `${activeBtn.offsetWidth}px`;
    filterGlider.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  }

  const initialActiveFilter = filterBtns.find((b) => b.classList.contains('is-active'));
  if (initialActiveFilter) {
    requestAnimationFrame(() => positionFilterGlider(initialActiveFilter));
    window.addEventListener('resize', () => {
      const currentActive = filterBtns.find((b) => b.classList.contains('is-active'));
      if (currentActive) positionFilterGlider(currentActive);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';

      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });
      positionFilterGlider(btn);

      let visibleCount = 0;
      accordionItems.forEach((item) => {
        const cats = (item.getAttribute('data-cats') || '').split(/\s+/);
        const match = filter === 'all' || cats.includes(filter);
        item.classList.toggle('is-hidden-filter', !match);
        if (match) visibleCount += 1;
      });

      if (filterCountEl) {
        filterCountEl.textContent = `Menampilkan ${visibleCount} Proyek`;
      }
    });
  });

  // 10F. Command Palette Modal (⌘K / Ctrl+K)
  const cmdOverlay = document.getElementById('cmd-modal-overlay');
  const cmdSearchInput = document.getElementById('cmd-search-input');
  const cmdList = document.getElementById('cmd-list');
  const cmdTriggerBtn = document.getElementById('cmd-trigger-btn');
  const footerCmdBtn = document.getElementById('footer-cmd-btn');
  const cmdCloseBtn = document.getElementById('cmd-close-btn');

  const COMMAND_ACTIONS = [
    {
      label: 'Buka & Cetak CV Format ATS',
      tag: 'CV ATS',
      keywords: 'cv ats resume pdf cetak print harvard',
      run: () => openAtsModal(),
    },
    {
      label: 'Unduh File Asli PDF CV ATS',
      tag: 'DOWNLOAD',
      keywords: 'download unduh pdf cv asli',
      run: () => {
        const a = document.createElement('a');
        a.href = 'assets/docs/David_Timoteus_CV_ATS.pdf';
        a.download = 'David_Timoteus_CV_ATS.pdf';
        a.click();
      },
    },
    {
      label: 'Lompat ke 01. Pengalaman & Pendidikan',
      tag: 'NAVIGASI',
      keywords: 'pengalaman kerja magang inline vsga msib gamelab polinema ipk',
      run: () => document.getElementById('pengalaman')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: 'Lompat ke 02. Indeks Proyek & Studi Kasus',
      tag: 'NAVIGASI',
      keywords: 'proyek project motaris lms pkpa myduit route wise jhar',
      run: () => document.getElementById('proyek')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: 'Inspeksi Sertifikat BNSP Junior Web Developer',
      tag: 'SERTIFIKAT',
      keywords: 'sertifikat bnsp skkni lisensi profesi',
      run: () => {
        document.getElementById('sertifikasi')?.scrollIntoView({ behavior: 'smooth' });
        document.querySelector('[data-cert-id="bnsp"]')?.click();
      },
    },
    {
      label: 'Inspeksi Sertifikat & Nilai VSGA Kominfo (Top 2)',
      tag: 'SERTIFIKAT',
      keywords: 'vsga kominfo top 2 capstone transkrip nilai',
      run: () => {
        document.getElementById('sertifikasi')?.scrollIntoView({ behavior: 'smooth' });
        document.querySelector('[data-cert-id="vsga"]')?.click();
      },
    },
    {
      label: 'Inspeksi Skor Resmi ETS TOEIC (600)',
      tag: 'SERTIFIKAT',
      keywords: 'toeic english ets sertifikat bahasa inggris',
      run: () => {
        document.getElementById('sertifikasi')?.scrollIntoView({ behavior: 'smooth' });
        document.querySelector('[data-cert-id="toeic"]')?.click();
      },
    },
    {
      label: 'Lompat ke 04. Matriks Keahlian & SKKNI',
      tag: 'NAVIGASI',
      keywords: 'skill keahlian tech stack nextjs laravel flutter mysql',
      run: () => document.getElementById('keahlian')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: 'Salin Email Resmi (kconkdeveloper@gmail.com)',
      tag: 'KONTAK',
      keywords: 'email mail kontak kconkdeveloper salin copy',
      run: () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('kconkdeveloper@gmail.com').then(() => {
            showToast('Tersalin: kconkdeveloper@gmail.com');
          });
        }
      },
    },
    {
      label: 'Ganti Tema Warna Crimson',
      tag: 'TEMA',
      keywords: 'tema warna theme obsidian velvet swiss dark light',
      run: () => themeSwitchBtn?.click(),
    },
  ];

  let cmdSelectedIdx = 0;
  let filteredCmds = COMMAND_ACTIONS;

  function renderCmdList(query = '') {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    filteredCmds = q
      ? COMMAND_ACTIONS.filter(
          (c) => c.label.toLowerCase().includes(q) || c.keywords.includes(q) || c.tag.toLowerCase().includes(q)
        )
      : COMMAND_ACTIONS;

    if (cmdSelectedIdx >= filteredCmds.length) cmdSelectedIdx = 0;

    if (filteredCmds.length === 0) {
      cmdList.innerHTML =
        '<div class="cmd-empty">Tidak ada aksi yang cocok.</div>';
      return;
    }

    cmdList.innerHTML = filteredCmds
      .map(
        (cmd, idx) => `
        <button type="button" class="cmd-item ${idx === cmdSelectedIdx ? 'is-selected' : ''}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === cmdSelectedIdx}">
          <span>${cmd.label}</span>
          <span class="cmd-item-tag">${cmd.tag}</span>
        </button>
      `
      )
      .join('');

    cmdList.querySelectorAll('.cmd-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-cmd-idx'));
        executeCmd(idx);
      });
    });
  }

  function executeCmd(idx) {
    const item = filteredCmds[idx];
    if (!item) return;
    closeCmdModal();
    item.run();
  }

  function openCmdModal() {
    if (!cmdOverlay) return;
    activateModal(cmdOverlay);
    cmdSelectedIdx = 0;
    if (cmdSearchInput) {
      cmdSearchInput.value = '';
      renderCmdList('');
      setTimeout(() => cmdSearchInput.focus(), 40);
    }
  }

  function closeCmdModal() {
    if (!cmdOverlay) return;
    deactivateModal(cmdOverlay);
  }

  if (cmdTriggerBtn) cmdTriggerBtn.addEventListener('click', openCmdModal);
  if (footerCmdBtn) footerCmdBtn.addEventListener('click', openCmdModal);
  if (cmdCloseBtn) cmdCloseBtn.addEventListener('click', closeCmdModal);
  if (cmdOverlay) {
    cmdOverlay.addEventListener('click', (e) => {
      if (e.target === cmdOverlay) closeCmdModal();
    });
  }

  if (cmdSearchInput) {
    cmdSearchInput.addEventListener('input', () => {
      cmdSelectedIdx = 0;
      renderCmdList(cmdSearchInput.value);
    });

    cmdSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filteredCmds.length > 0) {
          cmdSelectedIdx = (cmdSelectedIdx + 1) % filteredCmds.length;
          renderCmdList(cmdSearchInput.value);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filteredCmds.length > 0) {
          cmdSelectedIdx = (cmdSelectedIdx - 1 + filteredCmds.length) % filteredCmds.length;
          renderCmdList(cmdSearchInput.value);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeCmd(cmdSelectedIdx);
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      const openModal = [atsModalOverlay, zoomModalOverlay, cmdOverlay].find(
        (overlay) => overlay && overlay.classList.contains('is-open')
      );
      if (openModal) trapFocus(e, openModal);
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdOverlay?.classList.contains('is-open')) {
        closeCmdModal();
      } else {
        openCmdModal();
      }
    } else if (e.key === 'Escape') {
      closeCmdModal();
    }
  });
})();
