(function () {
  'use strict';

  let copy;
  let locale;

  function segments(selector, render) {
    const group = document.querySelector(selector);
    const buttons = Array.from(group.querySelectorAll('button'));
    let selected = buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true');
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        buttons[selected].setAttribute('aria-pressed', 'false');
        selected = index;
        button.setAttribute('aria-pressed', 'true');
        render(selected);
      });
    });
    group.hidden = false;
    return () => render(selected);
  }

  function element(tag, value) {
    const node = document.createElement(tag);
    node.textContent = value;
    return node;
  }

  const readerPanel = document.getElementById('dyslexi-panel-reader');
  const capturePanel = document.getElementById('dyslexi-panel-capture');
  const renderShowcaseTab = segments('.showcase-tabs', tab => {
    readerPanel.hidden = tab !== 0;
    capturePanel.hidden = tab !== 1;
  });

  // Keep the summary in sync with the full terminal output in the project dialog.
  const scanSummary = document.querySelector('#vr-demo pre').cloneNode(true);
  scanSummary.querySelector('.scan-breakdown').replaceWith('…\n');
  document.querySelector('.cover-veilrag').prepend(scanSummary);

  const renderVeilrag = segments('.vr-artifact .segments', tab => {
    document.getElementById('vr-demo').hidden = tab !== 0;
    document.getElementById('vr-roadmap').hidden = tab !== 1;
  });

  let selectedTerm = 0;
  const renderReader = segments('.reader .segments', adapted => {
    const sample = document.getElementById('reading-sample');
    const { terms, sample: sentence } = copy.dyslexi;
    const words = Object.keys(terms);
    const buttons = [];
    function explain(index) {
      selectedTerm = index;
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      document.getElementById('word').textContent = words[index];
      document.getElementById('definition').textContent = terms[words[index]];
    }

    sample.classList.toggle('adapted', Boolean(adapted));
    sample.replaceChildren();
    sentence.split(' ').forEach((part, index) => {
      const term = part.replaceAll('-', '').replace(/[.,]$/, '');
      const position = words.indexOf(term);
      const token = document.createElement(position === -1 ? 'span' : 'button');
      if (position !== -1) {
        token.type = 'button';
        token.setAttribute('aria-label', term);
        token.addEventListener('click', () => explain(position));
        buttons[position] = token;
      }
      if (adapted) {
        part.split('-').forEach(syllable => token.append(element('span', syllable)));
      } else {
        token.textContent = part.replaceAll('-', '');
      }
      if (index) sample.append(' ');
      sample.append(token);
    });
    explain(selectedTerm);
    sample.parentElement.hidden = false;
  });

  const chart = document.querySelector('.chart-box .macro-svg');
  const chartPreview = chart.cloneNode(true);
  chartPreview.querySelector('.macro-line-secondary').remove();
  chartPreview.removeAttribute('data-i18n-aria');
  chartPreview.removeAttribute('aria-label');
  chartPreview.setAttribute('viewBox', '-14 -6 485 214');
  chartPreview.setAttribute('aria-hidden', 'true');
  document.querySelector('.cover-norway .balance-key').before(chartPreview);
  const year = document.getElementById('year');
  const legend = Array.from(document.querySelectorAll('.legend-item'));
  const series = ['primary', 'deficit', 'secondary'].map((name, index) => {
    const toggle = legend[index].querySelector('input');
    const line = chart.querySelector('.macro-line-' + name);
    const dot = document.createElementNS(chart.namespaceURI, 'circle');
    dot.setAttribute('r', '4.5');
    dot.setAttribute('class', 'macro-dot-' + name);
    chart.append(dot);
    toggle.hidden = false;
    toggle.addEventListener('change', renderChart);
    return { toggle, line, dot, value: legend[index].querySelector('strong') };
  });

  // Read approximate percentages from the original SVG's 0% and +10% grid lines.
  const baseline = chart.querySelector('.macro-zero-line').y1.baseVal.value;
  const tenPercent = chart.querySelector('.macro-grid line:nth-child(2)').y1.baseVal.value;
  const scale = (baseline - tenPercent) / 10;
  const guide = document.createElementNS(chart.namespaceURI, 'line');
  guide.setAttribute('y1', '21');
  guide.setAttribute('y2', '173');
  guide.setAttribute('class', 'year-guide');
  chart.querySelector('.macro-grid').append(guide);
  year.parentElement.hidden = false;
  year.addEventListener('input', renderChart);

  function renderChart() {
    const index = year.valueAsNumber - Number(year.min);
    const x = series[0].line.points[index].x;
    guide.setAttribute('x1', x);
    guide.setAttribute('x2', x);
    document.getElementById('year-value').textContent = year.value;
    const formatter = new Intl.NumberFormat(locale, {
      style: 'percent', signDisplay: 'exceptZero', minimumFractionDigits: 1
    });
    const active = series.filter(item => item.toggle.checked);
    const summary = [year.value];
    series.forEach(({ toggle, line, dot, value }) => {
      const point = line.points[index];
      toggle.disabled = active.length === 1 && toggle.checked;
      line.style.display = dot.style.display = toggle.checked ? '' : 'none';
      dot.setAttribute('cx', point.x);
      dot.setAttribute('cy', point.y);
      value.textContent = toggle.checked ? formatter.format((baseline - point.y) / scale / 100) : '';
      if (toggle.checked) summary.push(value.previousElementSibling.textContent + ' ' + value.textContent);
    });
    year.setAttribute('aria-valuetext', summary.join(', '));
    chart.setAttribute('aria-label', summary.join(', '));
    chart.querySelector('.macro-callout-primary').style.display = series[0].toggle.checked ? '' : 'none';
  }

  function chooseYear(event) {
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(chart.getScreenCTM().inverse());
    const points = series[0].line.points;
    const ratio = (point.x - points[0].x) / (points[points.length - 1].x - points[0].x);
    const previous = year.value;
    year.value = Number(year.min) + Math.round(ratio * (points.length - 1));
    if (year.value !== previous) renderChart();
  }
  chart.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') chooseYear(event);
  });
  chart.addEventListener('click', chooseYear);

  window.updateProjects = function (projects, lang) {
    copy = projects;
    locale = lang === 'es' ? 'es-ES' : 'en-GB';
    renderShowcaseTab();
    renderVeilrag();
    renderReader();
    renderChart();
    window.updateCarousel?.(projects.carousel);
  };
})();
