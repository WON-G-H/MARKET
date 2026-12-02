(function () {
  'use strict';
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const data = () => window.MARKET_LEDGER?.quantCrowding || {snapshots:[],flowReports:[],methodology:{}};
  const signed = v => v == null ? '—' : (v > 0 ? '+' : '') + v.toFixed(2);
  const delta = (m, period) => m.comparisons.find(x => x.period === period)?.value == null ? null : Math.round((m.value - m.comparisons.find(x => x.period === period).value)*100)/100;
  function tabs(active) {
    return `<nav class="qc-tabs" aria-label="Quant 자료 계열"><a href="#quant?series=valuation" ${active==='valuation'?'aria-current="page"':''}>밸류에이션 <small>PER · PBR</small></a><a href="#quant?series=sector-factors" ${active==='sector-factors'?'aria-current="page"':''}>업종 이익·PER <small>26개 업종</small></a><a href="#quant?series=crowding" ${active==='crowding'?'aria-current="page"':''}>쏠림·수급 <small>미래에셋</small></a></nav>`;
  }
  function chart(s) {
    const labels=['1개월 전','1주일 전',s.observedAt.slice(5).replace('-','/')];
    const values=s.markets.flatMap(m=>[...m.comparisons.map(x=>x.value),m.value]);
    const low=Math.floor(Math.min(...values)*10-1)/10,high=Math.ceil(Math.max(...values)*10+1)/10;
    const y=v=>36+(high-v)/(high-low)*184,x=i=>76+i*252;
    const grid=Array.from({length:5},(_,i)=>low+(high-low)*i/4);
    return `<svg class="qc-chart" viewBox="0 0 660 280" role="img" aria-label="시장 쏠림 지표의 세 비교 구간. 아래 표에서 모든 수치를 확인할 수 있습니다.">
    ${grid.map(v=>`<line x1="62" y1="${y(v)}" x2="600" y2="${y(v)}" class="qt-grid"/><text x="49" y="${y(v)+4}" text-anchor="end" class="qc-tick">${v.toFixed(2)}</text>`).join('')}
    ${labels.map((t,i)=>`<text x="${x(i)}" y="257" text-anchor="middle" class="qc-tick">${esc(t)}</text>`).join('')}
    ${s.markets.map((m,i)=>{const ps=[...['1개월 전','1주일 전'].map(p=>m.comparisons.find(c=>c.period===p)?.value??null),m.value];return `<g class="qc-line-${i}">${ps.map((v,n)=>n&&v!=null&&ps[n-1]!=null?`<line x1="${x(n-1)}" y1="${y(ps[n-1])}" x2="${x(n)}" y2="${y(v)}"/>`:'').join('')}${ps.map((v,n)=>v==null?'':`<circle cx="${x(n)}" cy="${y(v)}" r="5"><title>${m.label} ${labels[n]} ${signed(v)}</title></circle>`).join('')}</g>`}).join('')}</svg>`;
  }
  function render(query='') {
    const d=data(),params=new URLSearchParams(query),rows=d.snapshots.slice().sort((a,b)=>a.observedAt.localeCompare(b.observedAt));
    const s=rows.find(x=>x.observedAt===params.get('date'))||rows.at(-1);
    if(!s)return `<div class="qt-page">${tabs('crowding')}<h1>시장 쏠림·수급</h1><p>기록된 자료가 없습니다.</p></div>`;
    const flow=d.flowReports.slice().sort((a,b)=>a.end.localeCompare(b.end)).filter(f=>f.publishedAt<=s.publishedAt).at(-1);
    return `<div class="qt-page" data-crowding-root>${tabs('crowding')}<header class="qt-header"><p class="qt-eyebrow">QUANT · CROWDING & FLOWS</p><h1>시장 쏠림과 수급의 변화</h1><p>시장별 지표의 이동과 업종별 언급, 실제 매매를 각 기준으로 살펴봅니다.</p><div class="qt-meta"><span>관측 ${s.observedAt}</span><span>게시 ${s.publishedAt} ${s.publishedTime}</span><span>미래에셋 · 지표값</span></div></header>
    <div class="qt-toolbar"><label>관측 자료<select id="qc-date">${rows.slice().reverse().map(r=>`<option value="${r.observedAt}" ${r.id===s.id?'selected':''}>${r.observedAt} 관측 · ${r.publishedAt} 게시</option>`).join('')}</select></label><button type="button" class="qt-button" id="qc-export">쏠림 이력 CSV</button></div>
    <div class="qc-cards">${s.markets.map((m,i)=>`<article class="qc-card qc-market-${i}"><p>${m.label}</p><strong>${signed(m.value)}</strong><span>1주 전 대비 <b>${signed(delta(m,'1주일 전'))}</b></span><span>1개월 전 대비 <b>${signed(delta(m,'1개월 전'))}</b></span></article>`).join('')}</div><p class="qt-note">변화 단위: 지표포인트 · 수익률이 아닙니다.</p>
    <section class="qt-section"><div class="qt-section-head"><div><p class="qt-eyebrow">RELATIVE PERIOD COMPARISON</p><h2>시장의 지표 이동</h2></div><span class="qt-unit">단위: 지표값</span></div><div class="qc-legend"><span><i class="qc-key qc-kospi"></i>KOSPI</span><span><i class="qc-key qc-kosdaq"></i>KOSDAQ</span></div>${chart(s)}<div class="qt-heatmap-scroll"><table class="qc-table"><caption class="qt-sr-only">시장별 비교 구간 수치와 변화</caption><thead><tr><th>시장</th><th>1개월 전</th><th>1주일 전</th><th>${s.observedAt.slice(5)}</th><th>주간 변화</th></tr></thead><tbody>${s.markets.map(m=>`<tr><th scope="row">${m.label}</th><td>${signed(m.comparisons.find(c=>c.period==='1개월 전')?.value)}</td><td>${signed(m.comparisons.find(c=>c.period==='1주일 전')?.value)}</td><td>${signed(m.value)}</td><td>${signed(delta(m,'1주일 전'))}</td></tr>`).join('')}</tbody></table></div><p class="qt-note">${esc(d.methodology.comparison)} 부호의 경제적 의미는 산식 확인 전까지 부여하지 않습니다.</p></section>
    <section class="qt-section"><div class="qt-section-head"><div><p class="qt-eyebrow">SECTOR MENTIONS</p><h2>상승폭이 큰 업종으로 언급</h2></div><span class="qt-unit">정성 정보 · 점수 미제공</span></div><div class="qc-sector-chips">${s.sectorIncreaseMentions.map(t=>`<span>${esc(t)}</span>`).join('')}</div><p class="qt-note">원문 나열 순서이며 정량 순위가 아닙니다. ‘쏠림 지표 ↑’ 항목은 공란으로, 업종이 없다는 뜻인지 확인되지 않았습니다. ${esc(d.methodology.missing)}</p></section>
    ${flow?`<section class="qt-section"><div class="qt-section-head"><div><p class="qt-eyebrow">WEEKLY FLOW MONITOR</p><h2>주체·시장·상품별 수급</h2></div><span class="qt-unit">${flow.start} ~ ${flow.end} · 억원</span></div><p>게시 ${flow.publishedAt} ${flow.publishedTime}. 주간 합산과 27일 하루 관측을 구분합니다.</p><div class="qt-heatmap-scroll" tabindex="0" role="region" aria-label="주간 수급 표. 가로 스크롤 가능"><table class="qc-table qc-flow-table"><caption class="qt-sr-only">상품·시장·기간별 순매수. 서로 다른 범위의 수치는 합산하지 않습니다.</caption><thead><tr><th>상품</th><th>시장 · 기간</th><th>주체</th><th>순매수</th><th>변화·범위</th></tr></thead><tbody>${flow.rows.map(r=>`<tr><td>${esc(r.group)}</td><th scope="row">${esc(r.scope)}</th><td>${esc(r.actor)}</td><td class="qc-number">${r.value>0?'+':''}${r.value.toLocaleString('ko-KR')}</td><td>${esc(r.comparison)}</td></tr>`).join('')}</tbody></table></div><div class="qc-industry-flows">${flow.industryFlows.map(r=>`<p><strong>${esc(r.actor)} 업종 매매</strong><br>${r.items.map(([n,v])=>`${esc(n)} ${v>0?'+':''}${v.toLocaleString('ko-KR')}억`).join(' · ')}</p>`).join('')}</div><p class="qt-note">${esc(flow.note)}</p><a href="${esc(flow.url)}" target="_blank" rel="noopener">제공 Flow Monitor 링크 ↗</a></section>`:''}
    <section class="qt-section qt-sources"><div class="qt-section-head"><div><p class="qt-eyebrow">SOURCE & METHOD</p><h2>출처와 해석 범위</h2></div></div><p>${esc(d.methodology.note)}</p><p class="qt-note">${esc(s.verification)}. 밸류에이션 기준일은 11/20, 쏠림 관측일은 11/27이며 서로 다른 지표 계열입니다.</p><a href="${esc(s.url)}" target="_blank" rel="noopener">제공 퀀트 Daily 링크 ↗</a><details><summary>이번 관측의 제공 문구</summary><pre class="qc-source">${esc(s.sourceText)}</pre></details><p class="qt-update-note">같은 산식의 새 자료는 관측일과 게시일을 나눠 누적합니다. 업종 수치가 확보되면 출처를 확인해 별도 기록합니다.</p></section></div>`;
  }
  function bind(root) {
    const select=root.querySelector('#qc-date');
    if(select)select.onchange=()=>{const query=new URLSearchParams({series:'crowding',date:select.value}).toString();history.replaceState(null,'','#quant?'+query);root.innerHTML=render(query);bind(root);root.querySelector('#qc-date').focus({preventScroll:true});};
    const button=root.querySelector('#qc-export');if(button)button.onclick=()=>{
      const rows=[['계열','게시일','관측일','시장','구간','비교 구간 관측일','지표값','검증 상태']];
      data().snapshots.forEach(s=>s.markets.forEach(m=>{m.comparisons.forEach(p=>rows.push([data().seriesId,s.publishedAt,s.observedAt,m.label,p.period,p.observedAt||'',p.value,s.verification]));rows.push([data().seriesId,s.publishedAt,s.observedAt,m.label,'현재',s.observedAt,m.value,s.verification]);}));
      const csv='\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
      const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='quant-mirae-crowding.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
  }
  const previous=window.MarketQuant;
  window.MarketQuantSeriesTabs=tabs;
  window.MarketQuant={...previous,render(query=''){return new URLSearchParams(query).get('series')==='crowding'?render(query):previous.render(query);},bind(root){if(root.querySelector('[data-crowding-root]'))bind(root);else previous.bind(root);},search(query){const q=query.toLowerCase(),s=data().snapshots.at(-1);return [...previous.search(query),...(s&&/quant|퀀트|쏠림|수급|kospi|kosdaq|운송|증권|호텔|에너지|미디어|유틸리티/i.test(q)?[{title:'시장·업종 쏠림과 주간 수급',summary:`미래에셋 · ${s.observedAt} 관측 · ${s.publishedAt} 게시 · 지표값·업종 언급·현물/선물/ETF`,url:'#quant?series=crowding'}]:[])];}};
})();
