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
  const srStatus = document.getElementById('sr-status');

  let currentLang = html.getAttribute('lang') === 'en' ? 'en' : 'es';

  // Per-button copy state & timeout tracking
  const copyStates = new WeakMap();
  let srStatusTimer = null;

  function getByPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  function announceStatus(message) {
    if (!srStatus || !message) return;
    if (srStatusTimer) clearTimeout(srStatusTimer);
    srStatus.textContent = '';
    srStatusTimer = setTimeout(function () {
      srStatus.textContent = message;
    }, 20);
  }

  function syncMobileMenuLabel() {
    if (!mobileMenuBtn) return;
    const dict = window.PORTFOLIO_I18N[currentLang];
    if (!dict || !dict.aria) return;
    const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-label', isOpen ? dict.aria.closeMenu : dict.aria.openMenu);
  }

  function syncCopyButtonLabel(btn) {
    const state = copyStates.get(btn);
    if (!state || !state.mode) return false;
    const dict = window.PORTFOLIO_I18N[currentLang];
    if (!dict) return false;
    if (state.mode === 'copied') {
      btn.textContent = getByPath(dict, state.copiedKey) || btn.textContent;
      return true;
    }
    if (state.mode === 'error') {
      btn.textContent = dict.aria.copyFailed;
      return true;
    }
    return false;
  }

  function syncUrlLanguage(lang) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.toString());
    } catch (e) {}
  }

  function applyLanguage(lang, isUserAction) {
    const dict = window.PORTFOLIO_I18N[lang];
    if (!dict) return;
    currentLang = lang;
    html.setAttribute('lang', lang);
    try {
      localStorage.setItem('pgm_lang', lang);
    } catch (e) {}

    if (isUserAction) {
      syncUrlLanguage(lang);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (syncCopyButtonLabel(el)) return;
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

    document.querySelectorAll('[data-cv-link]').forEach(function (el) {
      const href = el.getAttribute('href') || '';
      const prefix = href.indexOf('../assets/') === 0 ? '../assets/' : 'assets/';
      const file = lang === 'es' ? 'CV_Pablo_Garcia_Medina_ES.pdf' : 'CV_Pablo_Garcia_Medina.pdf';
      el.setAttribute('href', prefix + file);
      el.setAttribute('download', file);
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

    window.updateProjects(dict.projects, lang);
    syncMobileMenuLabel();
  }

  function navigateLanguage(nextLang) {
    try {
      localStorage.setItem('pgm_lang', nextLang);
    } catch (e) {}

    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      const hash = window.location.hash || '';
      const targetPath = nextLang === 'en' ? '/en/' : '/';
      const currentPath = window.location.pathname;
      const isEnPath = /^\/en(\/|$)/.test(currentPath);
      if ((nextLang === 'en' && !isEnPath) || (nextLang === 'es' && isEnPath)) {
        window.location.assign(targetPath + hash);
        return;
      }
    }

    applyLanguage(nextLang, true);
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', function () {
      navigateLanguage(currentLang === 'es' ? 'en' : 'es');
    });
  }

  /* ------------------------------------------------------------------------
     Sticky Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMobileDrawerOpen(open, returnFocus) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
    syncMobileMenuLabel();
    if (!open && returnFocus) {
      mobileMenuBtn.focus();
    }
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileDrawerOpen(!isOpen, false);
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileDrawerOpen(false, false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
        setMobileDrawerOpen(false, true);
      }
    });

    document.addEventListener('click', function (e) {
      if (
        mobileMenuBtn.getAttribute('aria-expanded') === 'true' &&
        header &&
        !header.contains(e.target)
      ) {
        setMobileDrawerOpen(false, false);
      }
    });

    const desktopMedia = window.matchMedia('(min-width: 921px)');
    const handleViewportChange = function (e) {
      if (e.matches && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
        setMobileDrawerOpen(false, false);
      }
    };
    if (desktopMedia.addEventListener) {
      desktopMedia.addEventListener('change', handleViewportChange);
    } else if (desktopMedia.addListener) {
      desktopMedia.addListener(handleViewportChange);
    }
  }

  /* ------------------------------------------------------------------------
     Copy-to-Clipboard with Fallback & Accessible Feedback
     ------------------------------------------------------------------------ */
  function copyTextWithFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return execCommandCopy(text);
      });
    }
    return execCommandCopy(text);
  }

  function execCommandCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) resolve();
        else reject(new Error('execCommand copy failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  function bindCopyButton(btn, text, idleKey, copiedKey, durationMs) {
    btn.addEventListener('click', function () {
      const prev = copyStates.get(btn);
      if (prev && prev.timer) clearTimeout(prev.timer);

      copyTextWithFallback(text).then(function () {
        const dict = window.PORTFOLIO_I18N[currentLang];
        const copiedText = getByPath(dict, copiedKey) || dict.aria.copiedToClipboard;
        btn.textContent = copiedText;
        btn.classList.remove('is-copy-error');
        btn.classList.add('is-copied');
        announceStatus(dict.aria.copiedToClipboard);

        const timer = setTimeout(function () {
          const latestDict = window.PORTFOLIO_I18N[currentLang];
          btn.textContent = getByPath(latestDict, idleKey) || btn.textContent;
          btn.classList.remove('is-copied');
          copyStates.delete(btn);
        }, durationMs);

        copyStates.set(btn, { mode: 'copied', idleKey: idleKey, copiedKey: copiedKey, timer: timer });
      }).catch(function () {
        const dict = window.PORTFOLIO_I18N[currentLang];
        btn.textContent = dict.aria.copyFailed;
        btn.classList.remove('is-copied');
        btn.classList.add('is-copy-error');
        announceStatus(dict.aria.copyFailed);

        const timer = setTimeout(function () {
          const latestDict = window.PORTFOLIO_I18N[currentLang];
          btn.textContent = getByPath(latestDict, idleKey) || btn.textContent;
          btn.classList.remove('is-copy-error');
          copyStates.delete(btn);
        }, durationMs);

        copyStates.set(btn, { mode: 'error', idleKey: idleKey, copiedKey: copiedKey, timer: timer });
      });
    });
  }

  if (copyEmailBtn) {
    bindCopyButton(copyEmailBtn, 'pablogarmed02@gmail.com', 'contact.copy', 'contact.copied', 1800);
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    const text = btn.getAttribute('data-copy');
    if (!text) return;
    bindCopyButton(btn, text, 'projects.dyslexi.copy', 'projects.dyslexi.copied', 1600);
  });

  // Initial sync
  applyLanguage(currentLang, false);
})();
