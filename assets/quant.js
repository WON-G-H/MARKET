(function () {
  'use strict';
  const ledger = () => window.MARKET_LEDGER?.quant || { sectors: [], snapshots: [], methodology: {} };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const valid = value => typeof value === 'number' && Number.isFinite(value);
  const signed = value => valid(value) ? (value > 0 ? '+' : '') + (Object.is(value, -0) ? 0 : value).toFixed(1) : '—';
  const short = date => date?.slice(5).replace('-', '.') || '—';
  const num = value => Math.round(value * 10) / 10;
  const sorted = () => ledger().snapshots.slice().sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));

  function state(query = '') {
    const params = new URLSearchParams(query), rows = sorted();
    const current = rows.find(s => s.publishedAt === params.get('date')) || rows.at(-1);
    const earlier = rows.filter(s => s.publishedAt < (current?.publishedAt || ''));
    const previous = earlier.find(s => s.publishedAt === params.get('compare')) || earlier.at(-1) || null;
    return {
      metric: params.get('metric') === 'pbr' ? 'pbr' : 'per',
      sector: ledger().sectors.some(s => s.id === params.get('sector')) ? params.get('sector') : 'it',
      current, previous, rows,
    };
  }

  const queryFor = s => new URLSearchParams({ metric: s.metric, date: s.current.publishedAt,
    ...(s.previous ? { compare: s.previous.publishedAt } : {}), sector: s.sector }).toString();
  const getValue = (snapshot, metric, id) => snapshot?.values?.[metric]?.[id] ?? null;
  const difference = (current, previous) => valid(current) && valid(previous) ? num(current - previous) : null;
  const tone = value => !valid(value) ? 'missing' : value < -.05 ? 'below' : value > .05 ? 'above' : 'neutral';

  function scales(s) {
    const values = ledger().sectors.flatMap(sector => [getValue(s.current, s.metric, sector.id), getValue(s.previous, s.metric, sector.id)]).filter(valid);
    const bound = Math.max(2, Math.ceil(Math.max(...values.map(Math.abs), 0)));
    return { bound, x: v => 8 + (v + bound) / (bound * 2) * 384 };
  }

  function dumbbell(current, previous, scale) {
    const { x, bound } = scale;
    const ticks = Array.from({ length: bound * 2 + 1 }, (_, i) => i - bound);
    return `<svg class="qt-row-chart" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <rect x="${x(-1)}" y="2" width="${x(1) - x(-1)}" height="36" class="qt-band"/>
      ${ticks.map(v => `<line x1="${x(v)}" y1="2" x2="${x(v)}" y2="38" class="${v === 0 ? 'qt-zero' : 'qt-grid'}"/>`).join('')}
      ${valid(previous) && valid(current) ? `<line x1="${x(previous)}" y1="20" x2="${x(current)}" y2="20" class="qt-change-line ${tone(current)}"/>` : ''}
      ${valid(previous) ? `<circle cx="${x(previous)}" cy="20" r=".01" class="qt-previous-dot"/>` : ''}
      ${valid(current) ? `<circle cx="${x(current)}" cy="20" r=".01" class="qt-current-dot ${tone(current)}"/>` : ''}
    </svg>`;
  }

  function overview(s) {
    const scale = scales(s), { bound } = scale;
    const axis = Array.from({ length: bound * 2 + 1 }, (_, i) => i - bound);
    const latestValues = ledger().sectors.map(sector => getValue(s.current, s.metric, sector.id)).filter(valid);
    const below = latestValues.filter(v => v < 0).length, above = latestValues.filter(v => v > 0).length;
    const changes = ledger().sectors.map(sector => ({ ...sector,
      delta: difference(getValue(s.current, s.metric, sector.id), getValue(s.previous, s.metric, sector.id)) })).filter(s => valid(s.delta));
    const biggest = changes.slice().sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))[0];
    return `<section class="qt-section" aria-labelledby="qt-overview-title">
      <div class="qt-section-head"><div><p class="qt-eyebrow">SECTOR OVERVIEW</p><h2 id="qt-overview-title">현재 위치와 직전 대비 변화</h2></div><span class="qt-unit">단위 σ · 약값</span></div>
      <div class="qt-summary"><div><span>평균보다 낮은 배수</span><strong>${below}<small> / ${latestValues.length}개</small></strong></div><div><span>평균보다 높은 배수</span><strong>${above}<small> / ${latestValues.length}개</small></strong></div><div><span>직전 대비 가장 큰 이동</span><strong class="qt-biggest">${biggest && biggest.delta !== 0 ? esc(biggest.label) + ' <small>' + signed(biggest.delta) + 'σ</small>' : s.previous ? '변화 없음' : '비교 자료 없음'}</strong></div></div>
      <div class="qt-dot-legend"><span><i class="qt-legend-dot previous"></i>${s.previous ? short(s.previous.publishedAt) + ' 비교' : '비교 자료 없음'}</span><span><i class="qt-legend-dot current"></i>${short(s.current.publishedAt)} 선택</span><span>음수: 낮은 배수 · 양수: 높은 배수</span></div>
      <div class="qt-row qt-axis" aria-hidden="true"><span>섹터</span><div class="qt-scale">${axis.map(v => `<span style="left:${(8 + (v + bound) / (bound * 2) * 384) / 4}%">${v > 0 ? '+' : ''}${v}</span>`).join('')}</div><span>선택일</span><span>변화</span></div>
      <div class="qt-sector-list">${ledger().sectors.map(sector => {
        const value = getValue(s.current, s.metric, sector.id), previous = getValue(s.previous, s.metric, sector.id), delta = difference(value, previous);
        return `<button type="button" class="qt-row qt-sector-row ${s.sector === sector.id ? 'selected' : ''}" data-qt-sector="${sector.id}" aria-pressed="${s.sector === sector.id}" aria-label="${esc(sector.label)} 선택. ${s.metric.toUpperCase()} 약 ${signed(value)} 시그마. 변화 ${signed(delta)} 시그마">
          <span class="qt-sector-name">${esc(sector.label)}</span>${dumbbell(value, previous, scale)}<span class="qt-value ${tone(value)}">${signed(value)}</span><span class="qt-delta">${signed(delta)}</span></button>`;
      }).join('')}</div>
      <p class="qt-note">섹터를 선택하면 아래 추이가 바뀝니다. 변화는 선택 자료에서 비교 자료를 뺀 값이며, 수익률이 아닙니다.</p>
    </section>`;
  }

  function heatmap(s) {
    return `<section class="qt-section" aria-labelledby="qt-heatmap-title"><div class="qt-section-head"><div><p class="qt-eyebrow">HISTORY</p><h2 id="qt-heatmap-title">날짜별 섹터 흐름</h2></div><span class="qt-unit">${s.metric.toUpperCase()} Z-Score</span></div>
      <div class="qt-heatmap-scroll" tabindex="0" role="region" aria-label="섹터별 과거 값. 가로 스크롤 가능">
      <table class="qt-heatmap"><caption class="qt-sr-only">보고서 발행일별 섹터 ${s.metric.toUpperCase()} Z-Score. 모든 값은 차트 판독 근사치.</caption><thead><tr><th scope="col">섹터</th>${s.rows.map(row => `<th scope="col" class="${row.id === s.current.id ? 'qt-current-column' : ''}">${row.publishedAt.slice(0, 4)}<br><strong>${short(row.publishedAt)}</strong></th>`).join('')}</tr></thead><tbody>
      ${ledger().sectors.map(sector => `<tr class="${sector.id === s.sector ? 'qt-selected-history' : ''}"><th scope="row">${esc(sector.label)}</th>${s.rows.map(row => {
        const value = getValue(row, s.metric, sector.id), intensity = Math.min(1, Math.abs(value || 0) / 2);
        return `<td><button type="button" data-qt-cell="${sector.id}" data-qt-date="${row.publishedAt}" class="qt-heat-cell ${tone(value)}" style="--qt-intensity:${.08 + intensity * .34}" aria-label="${row.publishedAt} ${esc(sector.label)}, 약 ${signed(value)} 시그마">${signed(value)}</button></td>`;
      }).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="qt-color-legend"><span class="below">−2σ 낮은 배수</span><i aria-hidden="true"></i><span class="above">높은 배수 +2σ</span></div>
      <p class="qt-note">보고서가 있는 날짜만 표시합니다. 누락된 날짜를 0으로 채우거나 일별 값으로 보간하지 않습니다.</p></section>`;
  }

  function trend(s) {
    const selected = ledger().sectors.find(sector => sector.id === s.sector) || ledger().sectors[0];
    const dates = s.rows.map(row => Date.parse(row.publishedAt + 'T00:00:00Z'));
    const start = dates[0], span = dates.at(-1) - start;
    const all = s.rows.flatMap(row => ['per', 'pbr'].map(metric => getValue(row, metric, selected.id))).filter(valid);
    const bound = Math.max(2, Math.ceil(Math.max(...all.map(Math.abs), 0)));
    const x = date => span ? 58 + (date - start) / span * 604 : 360;
    const y = value => 32 + (bound - value) / (bound * 2) * 218;
    const grid = Array.from({ length: bound * 2 + 1 }, (_, i) => i - bound);
    const labelIndexes = new Set([0, s.rows.length - 1]);
    for (let i = 1; i < 4; i++) labelIndexes.add(Math.round(i * (s.rows.length - 1) / 4));
    const points = metric => s.rows.map((row, index) => ({ row, x: x(dates[index]), value: getValue(row, metric, selected.id) }));
    const lines = ['per', 'pbr'].map(metric => {
      const ps = points(metric); let last = null, paths = '';
      ps.forEach(p => {
        if (!valid(p.value)) { last = null; return; }
        if (last) paths += `<line x1="${last.x}" y1="${y(last.value)}" x2="${p.x}" y2="${y(p.value)}" class="qt-trend-line ${metric}"/>`;
        last = p;
      });
      return paths + ps.filter(p => valid(p.value)).map(p => `<circle cx="${p.x}" cy="${y(p.value)}" r="${p.row.id === s.current.id ? 5.5 : 4}" class="qt-trend-dot ${metric}"><title>${p.row.publishedAt} ${metric.toUpperCase()} 약 ${signed(p.value)}σ</title></circle>`).join('');
    }).join('');
    return `<section class="qt-section" id="qt-trend" aria-labelledby="qt-trend-title"><div class="qt-section-head"><div><p class="qt-eyebrow">SELECTED SECTOR</p><h2 id="qt-trend-title">${esc(selected.label)}의 변화</h2></div><label class="qt-sector-select">섹터<select id="qt-sector">${ledger().sectors.map(sector => `<option value="${sector.id}" ${s.sector === sector.id ? 'selected' : ''}>${esc(sector.label)}</option>`).join('')}</select></label></div>
      <div class="qt-trend-legend"><span class="per">PER</span><span class="pbr">PBR</span><span>차트 판독값</span></div>
      <svg class="qt-trend-chart" viewBox="0 0 720 300" role="img" aria-labelledby="qt-trend-svg-title qt-trend-svg-description"><title id="qt-trend-svg-title">${esc(selected.label)} PER·PBR Z-Score 추이</title><desc id="qt-trend-svg-description">보고서 발행일별 근사치입니다. 아래 수치 표에서 모든 값을 확인할 수 있습니다.</desc>
      <rect x="58" y="${y(1)}" width="604" height="${y(-1) - y(1)}" class="qt-band"/>
      ${grid.map(value => `<line x1="58" y1="${y(value)}" x2="662" y2="${y(value)}" class="${value === 0 ? 'qt-zero' : 'qt-grid'}"/><text x="42" y="${y(value) + 5}" text-anchor="end" class="qt-chart-label">${value > 0 ? '+' : ''}${value}</text>`).join('')}
      ${lines}${s.rows.filter((row, index) => labelIndexes.has(index)).map(row => `<text x="${x(Date.parse(row.publishedAt + 'T00:00:00Z'))}" y="280" text-anchor="middle" class="qt-chart-label">${short(row.publishedAt)}</text>`).join('')}</svg>
      <div class="qt-trend-table-wrap"><table class="qt-trend-table"><caption class="qt-sr-only">${esc(selected.label)} 근사치 이력</caption><thead><tr><th>발행일</th><th>PER</th><th>PBR</th></tr></thead><tbody>${s.rows.map(row => `<tr class="${row.id === s.current.id ? 'active' : ''}"><th scope="row">${row.publishedAt}</th><td>${signed(getValue(row, 'per', selected.id))}</td><td>${signed(getValue(row, 'pbr', selected.id))}</td></tr>`).join('')}</tbody></table></div>
      <p class="qt-note">날짜 간 간격은 실제 발행일 차이입니다. 선은 자료 사이의 연결이며, 그 사이 시장 움직임을 측정한 값이 아닙니다.</p></section>`;
  }

  function sources(s) {
    return `<section class="qt-section qt-sources" aria-labelledby="qt-source-title"><div class="qt-section-head"><div><p class="qt-eyebrow">SOURCE & METHOD</p><h2 id="qt-source-title">자료와 읽는 방법</h2></div><button type="button" class="qt-button" id="qt-export">전체 이력 CSV</button></div>
      <p>${esc(ledger().methodology.note)}</p><p class="qt-note">${esc(ledger().methodology.dateBasis)} ${esc(ledger().methodology.reference)} ${esc(ledger().methodology.comparison)}</p>
      <details><summary>출처별 원도표 보기 · ${s.rows.length}건</summary><div class="qt-source-list">${s.rows.slice().reverse().map(row => `<article><h3>${row.publishedAt} · 신한투자증권</h3><p>${esc(row.title)} · ${row.page}쪽<br>${esc(row.sourceFile)}</p><details><summary>이 날짜의 원도표 펼치기</summary><a href="${esc(row.sourceImage)}" target="_blank" rel="noopener"><img src="${esc(row.sourceImage)}" alt="${row.publishedAt} 신한투자증권 ${row.page}쪽 원도표. 하단 섹터별 PER·PBR Z-Score" loading="lazy"></a></details></article>`).join('')}</div></details>
      <p class="qt-update-note">새로 올려주시는 보고서는 날짜별로 누적합니다. 출처·섹터 분류·산출 기준이 다른 지표는 같은 시계열에 합치지 않습니다.</p></section>`;
  }

  function render(query = '') {
    const s = state(query);
    if (!s.current) return '<section class="qt-page"><h1>Quant</h1><p>아직 기록된 자료가 없습니다.</p></section>';
    const prior = s.rows.filter(row => row.publishedAt < s.current.publishedAt);
    return `<div class="qt-page" data-quant-root>${window.MarketQuantSeriesTabs?.('valuation') || ''}<header class="qt-header"><p class="qt-eyebrow">QUANT · SECTOR VALUATION</p><h1>섹터 밸류에이션의 변화</h1><p>같은 기준에서 어디에 있고, 어느 쪽으로 움직였는지 확인합니다.</p><div class="qt-meta"><span>최신 자료 ${s.rows.at(-1).publishedAt}</span><span>${ledger().sectors.length}개 섹터 · ${s.rows.length}개 발행일</span><span>차트 판독 · 약 0.1σ 단위</span></div></header>
      <div class="qt-toolbar"><div class="qt-metric" role="group" aria-label="비교 지표"><button type="button" data-qt-metric="per" aria-pressed="${s.metric === 'per'}">PER</button><button type="button" data-qt-metric="pbr" aria-pressed="${s.metric === 'pbr'}">PBR</button></div>
      <label>선택 자료<select id="qt-date">${s.rows.slice().reverse().map(row => `<option value="${row.publishedAt}" ${row.id === s.current.id ? 'selected' : ''}>${row.publishedAt}</option>`).join('')}</select></label>
      <label>비교 자료<select id="qt-compare" ${!prior.length ? 'disabled' : ''}>${prior.length ? prior.slice().reverse().map(row => `<option value="${row.publishedAt}" ${row.id === s.previous?.id ? 'selected' : ''}>${row.publishedAt}</option>`).join('') : '<option>이전 자료 없음</option>'}</select></label><span class="qt-date-basis">보고서 발행일 기준</span></div>
      ${overview(s)}<div class="qt-detail-grid">${heatmap(s)}${trend(s)}</div>${sources(s)}</div>`;
  }

  function downloadCSV() {
    const rows = [['발행일', '별도 관측일', '섹터', 'PER Z-Score', 'PBR Z-Score', '값의 성격', '출처', '쪽']];
    sorted().forEach(snapshot => ledger().sectors.forEach(sector => rows.push([snapshot.publishedAt, snapshot.observedAt || '', sector.label,
      getValue(snapshot, 'per', sector.id) ?? '', getValue(snapshot, 'pbr', sector.id) ?? '', '차트 판독 근사치·0.1σ', snapshot.sourceFile, snapshot.page])));
    const csv = '\ufeff' + rows.map(row => row.map(v => '"' + String(v).replaceAll('"', '""') + '"').join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })), link = document.createElement('a');
    link.href = url; link.download = 'quant-sector-zscore.csv'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function bind(root) {
    if (!root.querySelector('[data-quant-root]')) return;
    function update(patch, focusId) {
      const params = new URLSearchParams(location.hash.split('?')[1] || '');
      Object.entries(patch).forEach(([key, value]) => params.set(key, value));
      if (patch.date) params.delete('compare');
      const s = state(params.toString()), query = queryFor(s), scroll = window.scrollY;
      history.replaceState(null, '', '#quant?' + query);
      root.innerHTML = render(query); bind(root);
      if (focusId) root.querySelector('#' + focusId)?.focus({ preventScroll: true });
      window.scrollTo(0, scroll);
    }
    root.querySelectorAll('[data-qt-metric]').forEach(button => button.onclick = () => update({ metric: button.dataset.qtMetric }));
    root.querySelectorAll('[data-qt-sector]').forEach(button => button.onclick = () => update({ sector: button.dataset.qtSector }));
    root.querySelectorAll('[data-qt-cell]').forEach(button => button.onclick = () => update({ sector: button.dataset.qtCell, date: button.dataset.qtDate }));
    for (const [id, key] of [['qt-date', 'date'], ['qt-compare', 'compare'], ['qt-sector', 'sector']]) {
      const element = root.querySelector('#' + id);
      if (element) element.onchange = () => update({ [key]: element.value }, id);
    }
    root.querySelector('#qt-export').onclick = downloadCSV;
  }

  function search(query) {
    if (!ledger().snapshots.length) return [];
    const q = query.toLowerCase(), latest = sorted().at(-1).publishedAt;
    const broad = /^(quant|퀀트|z-score|zscore|표준편차|밸류에이션|per|pbr)$/.test(q);
    return ledger().sectors.filter(sector => broad || sector.label.toLowerCase().includes(q)).map(sector => ({
      title: sector.label + ' · PER/PBR Z-Score', summary: '날짜별 위치와 변화 · 차트 판독 근사치 · 최신 자료 ' + latest,
      url: '#quant?sector=' + sector.id,
    }));
  }
  window.MarketQuant = { render, bind, search, state, difference, getValue };
})();
