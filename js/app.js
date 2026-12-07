(function () {
  'use strict';

  const html = document.documentElement;
  const header = document.getElementById('site-header');
  const langToggleBtn = document.getElementById('lang-toggle');
  const langIndicators = document.querySelectorAll('[data-lang-indicator]');
  const metaDescription = document.querySelector('meta[name="description"]');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const copyEmailBtn = document.getElementById('copy-email-btn');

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
     1. Interactive Snowflake Medallion Table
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
      const isSelected = row.getAttribute('data-layer') === layer;
      row.classList.toggle('is-selected', isSelected);
      row.setAttribute('aria-selected', String(isSelected));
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
      el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      const val = getByPath(dict, key);
      if (val !== null) {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      const val = getByPath(dict, el.getAttribute('data-i18n-alt'));
      if (val !== null) el.setAttribute('alt', val);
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
          copyEmailBtn.classList.add('is-copied');
          setTimeout(function () {
            copyEmailBtn.textContent = window.PORTFOLIO_I18N[currentLang].contact.copy;
            copyEmailBtn.classList.remove('is-copied');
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
        btn.classList.add('is-copied');
        setTimeout(function () {
          btn.textContent = window.PORTFOLIO_I18N[currentLang].projects.dyslexi.copy;
          btn.classList.remove('is-copied');
        }, 1600);
      }).catch(function () {});
    });
  });

  // Initial sync
  applyLanguage(currentLang);
  selectMedallionLayer('bronze');
})();
