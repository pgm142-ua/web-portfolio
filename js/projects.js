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

  // One fictional dataset drives all four views.
  const duplicate = document.getElementById('duplicate');
  const salesCheck = duplicate.closest('.sales-check');
  const orders = [
    { id: 101, channel: 0, amount: 120 },
    { id: 102, channel: 1, amount: 120 },
    { id: 103, channel: 0, amount: null },
    { id: 104, channel: 0, amount: 60 }
  ];

  // The example uses load_seq to preserve the input order of the Bronze rows.
  const stageSql = [
    `COPY INTO bronze.raw_orders
  (order_id, channel, amount)
FROM @ops_stage;`,
    `CREATE VIEW silver.orders AS
SELECT order_id, channel, amount
FROM bronze.raw_orders
WHERE amount IS NOT NULL
QUALIFY ROW_NUMBER() OVER (
  PARTITION BY order_id
  ORDER BY load_seq
) = 1;`,
    `CREATE VIEW gold.sales_by_channel AS
SELECT channel, COUNT(*) AS orders,
       SUM(amount) AS sales
FROM silver.orders
GROUP BY channel;`,
    `SELECT channel, sales
FROM gold.sales_by_channel
ORDER BY sales DESC;`
  ];

  const renderPipeline = segments('.pipeline .segments', stage => {
    const data = copy.dxc;
    const raw = orders.slice();
    if (duplicate.checked) raw.splice(2, 0, { ...orders[1] });
    const priced = raw.filter(order => order.amount !== null);
    const valid = priced.filter((order, index) =>
      priced.findIndex(row => row.id === order.id) === index
    );
    const currency = new Intl.NumberFormat(locale, {
      style: 'currency', currency: 'EUR', maximumFractionDigits: 0
    });
    const sales = data.channels.map((name, index) => {
      const rows = valid.filter(order => order.channel === index);
      return [name, rows.length, rows.reduce((sum, order) => sum + order.amount, 0)];
    });
    const total = sales.reduce((sum, row) => sum + row[2], 0);
    const [title, description] = data.stages[stage];
    document.getElementById('stage-title').textContent = title;
    document.getElementById('stage-desc').textContent = stage < 2 && !duplicate.checked
      ? data.unique : description;
    document.getElementById('stage-sql').textContent = stageSql[stage];
    const sum = raw.reduce((acc, order) => acc + (order.amount ?? 0), 0);
    document.getElementById('amount-label').textContent = stage ? data.clean : data.raw;
    document.getElementById('amount').textContent = currency.format(stage ? total : sum);
    const difference = sum - total;
    const deduction = difference > 0
      ? '−' + currency.format(difference) + ' ' + data.deduction
      : data.noDuplicate;
    document.getElementById('deduction').textContent = stage ? deduction : '';
    salesCheck.hidden = false;
    salesCheck.classList.toggle('has-duplicate', !stage && duplicate.checked);
    const panel = document.getElementById('stage-data');
    panel.replaceChildren();
    if (stage === 3) {
      panel.append(element('strong', data.total + ' · ' + currency.format(total)));
      sales.forEach(([name, , amount]) => {
        const bar = document.createElement('div');
        bar.className = 'sales-bar';
        bar.style.setProperty('--share', amount / total * 100 + '%');
        bar.append(element('span', name), element('strong', currency.format(amount)));
        panel.append(bar);
      });
      return;
    }

    const table = document.createElement('table');
    table.setAttribute('aria-labelledby', 'stage-title');
    const header = table.createTHead().insertRow();
    (stage === 2 ? data.metrics : data.columns).forEach(label => {
      const th = element('th', label);
      th.scope = 'col';
      header.append(th);
    });
    const body = table.createTBody();
    const rows = stage === 2 ? sales : (stage === 0 ? raw : valid).map(order =>
      ['#' + order.id, data.channels[order.channel], order.amount]
    );
    rows.forEach(([first, second, amount], index) => {
      const row = body.insertRow();
      row.insertCell().textContent = first;
      row.insertCell().textContent = second;
      row.insertCell().textContent = amount === null ? 'NULL' : currency.format(amount);
      if (stage === 0 && !valid.includes(raw[index])) row.className = 'flagged';
    });
    panel.append(table);
  });

  duplicate.addEventListener('change', renderPipeline);

  const chart = document.querySelector('.macro-svg');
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
    renderPipeline();
    renderChart();
  };
})();
