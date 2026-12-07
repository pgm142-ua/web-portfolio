(function () {
  'use strict';

  const html = document.documentElement;
  const header = document.getElementById('site-header');
  const readingToggle = document.getElementById('reading-toggle');
  const readingRuler = document.getElementById('reading-ruler');
  const cardEasyBtn = document.getElementById('activate-easy-from-card');
  const footerModeNote = document.getElementById('footer-mode-note');
  const langToggleBtn = document.getElementById('lang-toggle');
  const langIndicators = document.querySelectorAll('[data-lang-indicator]');
  const metaDescription = document.querySelector('meta[name="description"]');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const copyEmailBtn = document.getElementById('copy-email-btn');

  // DyslexiAssist interactive workbench controls
  const workbench = document.getElementById('dyslexi-workbench');
  const labCanvas = document.getElementById('lab-canvas');
  const labLeading = document.getElementById('lab-leading');
  const labLeadingVal = document.getElementById('lab-leading-val');
  const labFontBtns = document.querySelectorAll('[data-lab-font]');
  const labSurfaceBtns = document.querySelectorAll('[data-lab-surface]');

  // Medallion interactive table rows
  const medRows = document.querySelectorAll('.med-row');
  const medallionDetailTitle = document.getElementById('medallion-detail-title');
  const medallionDetailDesc = document.getElementById('medallion-detail-desc');

  let currentLang = html.getAttribute('lang') === 'en' ? 'en' : 'es';
  let currentLayer = 'bronze';

  function getByPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  /* ------------------------------------------------------------------------
     1. Easy Reading Mode + Reading Ruler
     ------------------------------------------------------------------------ */
  function syncReadingUI() {
    const isEasy = html.getAttribute('data-reading') === 'easy';
    if (readingToggle) {
      readingToggle.checked = isEasy;
      readingToggle.setAttribute('aria-checked', String(isEasy));
    }
    const dict = window.PORTFOLIO_I18N[currentLang];
    if (cardEasyBtn && dict) {
      cardEasyBtn.textContent = isEasy ? dict.projects.dyslexi.ctaActive : dict.projects.dyslexi.cta;
    }
    if (footerModeNote && dict) {
      footerModeNote.textContent = isEasy ? dict.footer.modeEasy : dict.footer.modeNormal;
    }
    if (!isEasy && readingRuler) {
      readingRuler.classList.remove('is-visible');
    }
  }

  function setReadingMode(enabled) {
    html.setAttribute('data-reading', enabled ? 'easy' : 'normal');
    try {
      localStorage.setItem('pgm_reading_mode', enabled ? 'easy' : 'normal');
    } catch (e) {}
    syncReadingUI();
  }

  if (readingToggle) {
    readingToggle.addEventListener('change', function () {
      setReadingMode(readingToggle.checked);
    });
  }

  if (cardEasyBtn) {
    cardEasyBtn.addEventListener('click', function () {
      setReadingMode(html.getAttribute('data-reading') !== 'easy');
    });
  }

  if (readingRuler) {
    window.addEventListener('pointermove', function (e) {
      if (html.getAttribute('data-reading') !== 'easy') return;
      if (e.pointerType !== 'mouse') return;
      readingRuler.style.top = e.clientY + 'px';
      readingRuler.classList.add('is-visible');
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      readingRuler.classList.remove('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     2. DyslexiAssist Interactive Reading Studio Controls
     ------------------------------------------------------------------------ */
  if (labLeading && labCanvas && labLeadingVal) {
    function updateLeading() {
      const v = Number(labLeading.value).toFixed(1);
      labLeadingVal.textContent = v + 'x';
      labCanvas.style.setProperty('--lab-leading', v);
    }
    labLeading.addEventListener('input', updateLeading);
    updateLeading();
  }

  labFontBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const font = btn.getAttribute('data-lab-font');
      if (workbench) workbench.setAttribute('data-font', font);
      labFontBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  labSurfaceBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const surface = btn.getAttribute('data-lab-surface');
      if (workbench) workbench.setAttribute('data-surface', surface);
      labSurfaceBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  /* ------------------------------------------------------------------------
     3. Interactive Snowflake Medallion Table
     ------------------------------------------------------------------------ */
  function updateMedallionCopy() {
    const dict = window.PORTFOLIO_I18N[currentLang];
    if (!dict || !medallionDetailTitle || !medallionDetailDesc) return;
    const dxc = dict.projects.dxc;
    if (currentLayer === 'bronze') {
      medallionDetailTitle.textContent = dxc.bronzeTitle;
      medallionDetailDesc.textContent = dxc.bronzeDesc;
    } else if (currentLayer === 'silver') {
      medallionDetailTitle.textContent = dxc.silverTitle;
      medallionDetailDesc.textContent = dxc.silverDesc;
    } else {
      medallionDetailTitle.textContent = dxc.goldTitle;
      medallionDetailDesc.textContent = dxc.goldDesc;
    }
  }

  function selectMedallionLayer(layer) {
    currentLayer = layer;
    medRows.forEach(function (row) {
      row.classList.toggle('is-selected', row.getAttribute('data-layer') === layer);
    });
    updateMedallionCopy();
  }

  medRows.forEach(function (row) {
    row.addEventListener('click', function () {
      selectMedallionLayer(row.getAttribute('data-layer'));
    });
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectMedallionLayer(row.getAttribute('data-layer'));
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Bilingual ES / EN Switcher
     ------------------------------------------------------------------------ */
  function syncMobileMenuLabel() {
    if (!mobileMenuBtn) return;
    const dict = window.PORTFOLIO_I18N[currentLang];
    if (!dict || !dict.aria) return;
    const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-label', isOpen ? dict.aria.closeMenu : dict.aria.openMenu);
  }

  function applyLanguage(lang) {
    const dict = window.PORTFOLIO_I18N[lang];
    if (!dict) return;
    currentLang = lang;
    html.setAttribute('lang', lang);
    try {
      localStorage.setItem('pgm_lang', lang);
    } catch (e) {}

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const val = getByPath(dict, key);
      if (val === null) return;
      if (key === 'lab.p2') {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      const val = getByPath(dict, key);
      if (val !== null) {
        el.setAttribute('aria-label', val);
      }
    });

    if (langToggleBtn) {
      langToggleBtn.setAttribute('data-current-lang', lang);
      if (dict.aria && dict.aria.langToggle) {
        langToggleBtn.setAttribute('aria-label', dict.aria.langToggle);
        langToggleBtn.setAttribute('title', dict.aria.langToggle);
      }
    }

    langIndicators.forEach(function (pill) {
      const active = pill.getAttribute('data-lang-indicator') === lang;
      pill.classList.toggle('is-active', active);
    });

    if (dict.meta) {
      document.title = dict.meta.title;
      if (metaDescription) {
        metaDescription.setAttribute('content', dict.meta.description);
      }
    }

    updateMedallionCopy();
    syncReadingUI();
    syncMobileMenuLabel();
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', function () {
      applyLanguage(currentLang === 'es' ? 'en' : 'es');
    });
  }

  /* ------------------------------------------------------------------------
     5. Sticky Header, Mobile Drawer & Copy Email
     ------------------------------------------------------------------------ */
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
      mobileDrawer.hidden = isOpen;
      syncMobileMenuLabel();
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
        syncMobileMenuLabel();
      });
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      const email = 'pablogarmed02@gmail.com';
      const dict = window.PORTFOLIO_I18N[currentLang];
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyEmailBtn.textContent = dict.contact.copied;
          setTimeout(function () {
            copyEmailBtn.textContent = window.PORTFOLIO_I18N[currentLang].contact.copy;
          }, 1800);
        }).catch(function () {});
      }
    });
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const text = btn.getAttribute('data-copy');
      const dict = window.PORTFOLIO_I18N[currentLang];
      if (!text || !navigator.clipboard || !navigator.clipboard.writeText) return;
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = dict.projects.dyslexi.copied;
        setTimeout(function () {
          btn.textContent = window.PORTFOLIO_I18N[currentLang].projects.dyslexi.copy;
        }, 1600);
      }).catch(function () {});
    });
  });

  /* ------------------------------------------------------------------------
     6. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll('.studio-card, .ledger-case, .timeline-row, .about-grid');

  if (!prefersReduced && 'IntersectionObserver' in window) {
    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
    });

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Initial sync
  applyLanguage(currentLang);
  selectMedallionLayer('bronze');
})();
