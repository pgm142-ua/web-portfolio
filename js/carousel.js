(function () {
  'use strict';

  const carousel = document.querySelector('[data-projects-carousel]');
  const viewport = carousel.querySelector('[data-carousel-viewport]');
  const slides = Array.from(viewport.querySelectorAll('.carousel-slide'));
  const tabs = Array.from(carousel.querySelectorAll('.project-index a'));
  const current = carousel.querySelector('[data-carousel-current]');
  const status = carousel.querySelector('[data-carousel-status]');
  const autoplay = carousel.querySelector('[data-carousel-autoplay]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = document.getElementById('project-dialog');
  const dialogBody = document.getElementById('project-dialog-body');
  // Keep the inline articles and native details when enhancement isn't supported.
  if (!dialog.showModal || !Element.prototype.animate || slides.length < 2) return;

  const count = slides.length;
  const wrap = i => (i + count) % count;
  const number = i => String(i).padStart(2, '0');
  const fromHash = hash => tabs.findIndex(tab => tab.hash === hash);
  const title = slide => slide.querySelector('.project-title').textContent;
  let active = Math.max(0, fromHash(location.hash));
  let drag = null;
  let paused = false;
  let hovering = false;
  let visible = !('IntersectionObserver' in window);
  let progress;

  const defaultCtas = {
    veilrag: 'Ver análisis',
    dyslexi: 'Probar lector',
    norway: 'Explorar gráfico'
  };

  // Move each example once. Its inputs, listeners and state survive closing the dialog.
  const panels = slides.map(slide => {
    const details = slide.querySelector('.case-more');
    const artifact = slide.querySelector('.vr-artifact, .ledger-artifact');
    if (!details || !artifact) return null;
    const panel = document.createElement('div');
    panel.className = 'project-panel';
    panel.hidden = true;
    const story = document.createElement('div');
    const demo = document.createElement('div');
    const hook = slide.querySelector('.project-hook');
    const actions = slide.querySelector('.demo-actions');
    const links = slide.querySelector('.project-links') || document.createElement('div');
    links.className = 'project-links';
    const projectKey = slide.dataset.project;
    const ctaKey = projectKey ? 'projects.' + projectKey + '.cta' : 'projects.carousel.goTo';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-more-btn';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', dialog.id);
    button.innerHTML = '<span data-i18n="' + ctaKey + '">' + (defaultCtas[projectKey] || 'Ver proyecto') + '</span>' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
    links.prepend(button);
    details.replaceWith(links);

    const external = links.querySelector('a');
    story.append(hook, details.querySelector('.case-details'), slide.querySelector('.project-stack').cloneNode(true));
    if (external) story.append(external.cloneNode(true));
    if (actions) demo.append(actions);
    demo.append(artifact);
    panel.append(demo, story);
    dialogBody.append(panel);
    button.addEventListener('click', () => {
      const primaryExample = panel.querySelector('.vr-artifact .segments button, .showcase-tabs button');
      if (primaryExample && primaryExample.getAttribute('aria-pressed') !== 'true') {
        primaryExample.click();
      }
      setPaused(true);
      document.getElementById('project-dialog-meta').replaceChildren(
        slide.querySelector('.project-meta').cloneNode(true)
      );
      document.getElementById('project-dialog-title').textContent = title(slide);
      panel.hidden = false;
      document.documentElement.classList.add('dialog-open');
      dialog.showModal();
      dialog.querySelector('.project-dialog-inner').scrollTop = 0;
      syncPlayback();
    });
    return panel;
  });

  dialog.querySelector('[data-dialog-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    panels.forEach(panel => { if (panel) panel.hidden = true; });
    document.documentElement.classList.remove('dialog-open');
    syncPlayback();
  });

  function updatePlaybackLabel() {
    if (!labels) return;
    autoplay.title = paused ? labels.resumeAuto : labels.pauseAuto;
    autoplay.setAttribute('aria-label', autoplay.title);
  }

  function setPaused(nextPaused) {
    paused = nextPaused;
    carousel.classList.toggle('is-paused', paused);
    autoplay.classList.toggle('is-paused', paused);
    updatePlaybackLabel();
    syncPlayback();
  }

  let labels;
  window.updateCarousel = function (translations) {
    labels = translations;
    carousel.setAttribute('aria-roledescription', labels.kind);
    slides.forEach((slide, i) => {
      slide.setAttribute('role', 'group');
      slide.removeAttribute('aria-labelledby');
      slide.setAttribute('aria-roledescription', labels.slide);
      slide.setAttribute('aria-label', (i + 1) + ' ' + labels.slideOf + ' ' + count + ' · ' + title(slide));
      const moreBtn = slide.querySelector('.project-more-btn');
      if (moreBtn) {
        const ctaLabel = moreBtn.querySelector('[data-i18n]')?.textContent || labels.goTo;
        moreBtn.setAttribute('aria-label', ctaLabel + ' · ' + title(slide));
      }
    });
    updatePlaybackLabel();
  };

  // The underline is also the clock. Pausing preserves the elapsed time.
  function syncPlayback() {
    if (!progress) return;
    const canPlay = visible && !paused && !hovering && !drag && !dialog.open &&
      !document.hidden && !reducedMotion.matches &&
      !carousel.querySelector(':focus-visible:not([data-carousel-autoplay])');
    if (canPlay) progress.play();
    else progress.pause();
  }

  function showSlide(index, announce) {
    active = wrap(index);
    slides.forEach((slide, i) => {
      slide.inert = i !== active;
      slide.classList.toggle('is-active', i === active);
      if (i === active) tabs[i].setAttribute('aria-current', 'true');
      else tabs[i].removeAttribute('aria-current');
    });
    current.textContent = number(active + 1);
    if (announce) status.textContent = slides[active].getAttribute('aria-label');

    if (progress) {
      progress.onfinish = null;
      progress.cancel();
    }
    progress = tabs[active].querySelector('.project-progress').animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: 9000, fill: 'both' }
    );
    progress.onfinish = () => goTo(active + 1, false, false);
    syncPlayback();
  }

  // Position is measured in cards. It can cross zero in either direction.
  // Shifting a card to the other side of the loop only happens out of sight.
  let position = active;
  let destination = active;
  let frame = 0;

  function paint(value) {
    position = value;
    slides.forEach((slide, i) => {
      const offset = i - value - count * Math.round((i - value) / count);
      const distance = Math.abs(offset);
      slide.style.visibility = distance < 1 ? 'visible' : 'hidden';
      if (distance >= 1) return;
      slide.style.transform = 'translate3d(' + (offset * 100) + '%,0,0) scale(' + (1 - 0.035 * distance) + ')';
      slide.style.opacity = Math.max(0, Math.min(1, (1 - distance) * 1.35));
    });
  }

  function settle() {
    cancelAnimationFrame(frame);
    const start = position;
    const delta = destination - start;
    if (reducedMotion.matches || Math.abs(delta) < 0.002) {
      paint(destination);
      return;
    }
    const duration = Math.min(760, 380 + Math.abs(delta) * 280);
    const began = performance.now();

    function move(now) {
      const t = Math.min(1, Math.max(0, now - began) / duration);
      const ease = 1 - Math.pow(1 - t, 3.2);
      paint(start + delta * ease);
      if (t < 1) frame = requestAnimationFrame(move);
    }
    frame = requestAnimationFrame(move);
  }

  function goTo(index, announce = true, manual = true) {
    if (dialog.open || drag) return;
    if (manual && !paused) setPaused(true);
    const target = wrap(index);
    if (target !== active) {
      const step = index - active;
      destination += Math.abs(step) > count / 2 ? step - Math.sign(step) * count : step;
      showSlide(target, announce);
    }
    settle();
  }

  carousel.querySelector('[data-carousel-prev]').addEventListener('click', () => goTo(active - 1));
  carousel.querySelector('[data-carousel-next]').addEventListener('click', () => goTo(active + 1));
  autoplay.addEventListener('click', () => {
    setPaused(!paused);
  });
  function syncMotion() {
    autoplay.hidden = reducedMotion.matches;
    if (reducedMotion.matches) settle();
    syncPlayback();
  }
  reducedMotion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncPlayback);
  carousel.addEventListener('focusin', syncPlayback);
  carousel.addEventListener('focusout', () => queueMicrotask(syncPlayback));
  viewport.addEventListener('pointerenter', event => {
    hovering = event.pointerType === 'mouse';
    syncPlayback();
  });
  viewport.addEventListener('pointerleave', () => {
    hovering = false;
    syncPlayback();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.4;
      syncPlayback();
    }, { threshold: 0.4 }).observe(viewport);
  }

  carousel.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const keys = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: count - 1 };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    const focusTab = viewport.contains(event.target) || event.target.closest('.project-index');
    goTo(keys[event.key]);
    if (focusTab) tabs[active].focus({ preventScroll: true });
  });

  function navigateToProject(hash) {
    const index = fromHash(hash);
    if (index < 0) return;
    goTo(index);
    carousel.scrollIntoView({ block: 'start' });
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#proj-"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (tabs.includes(link)) goTo(fromHash(link.hash));
    else navigateToProject(link.hash);
  });
  window.addEventListener('hashchange', () => navigateToProject(location.hash));

  // Keep vertical page scroll native. A captured swipe ends on the viewport,
  // so releasing the pointer over a project never activates its button.
  viewport.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary || event.target.closest('a')) return;
    drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      lastX: event.clientX, time: event.timeStamp, velocity: 0, moving: false
    };
    syncPlayback();
  });

  window.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moving) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      if (Math.abs(dx) <= Math.abs(dy)) {
        drag = null;
        syncPlayback();
        return;
      }
      viewport.setPointerCapture(drag.id);
      carousel.classList.add('is-dragging');
      cancelAnimationFrame(frame);
      drag.moving = true;
      drag.start = position;
      drag.width = viewport.clientWidth;
    }
    const dt = event.timeStamp - drag.time;
    if (dt > 0) drag.velocity = (event.clientX - drag.lastX) / dt;
    drag.time = event.timeStamp;
    drag.lastX = event.clientX;
    paint(drag.start - Math.max(-1, Math.min(1, dx / drag.width)));
  });

  function release(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const gesture = drag;
    drag = null;
    if (gesture.moving) {
      carousel.classList.remove('is-dragging');
      const dx = gesture.lastX - gesture.x;
      const flick = event.timeStamp - gesture.time < 80 && Math.abs(gesture.velocity) > 0.45;
      const far = Math.abs(dx) > Math.min(90, gesture.width * 0.17);
      if (event.type === 'pointerup' && (far || (flick && Math.abs(dx) > 18))) {
        goTo(active - Math.sign(dx));
      } else {
        settle();
      }
    }
    syncPlayback();
  }

  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  viewport.addEventListener('lostpointercapture', event => {
    if (event.target === viewport) release(event);
  });
  carousel.querySelector('[data-carousel-total]').textContent = number(count);
  tabs.forEach(tab => {
    const bar = document.createElement('span');
    bar.className = 'project-progress';
    tab.append(bar);
  });
  carousel.classList.add('is-ready');
  paint(active);
  showSlide(active, false);
  syncMotion();
  if (fromHash(location.hash) >= 0) requestAnimationFrame(() => navigateToProject(location.hash));
})();
