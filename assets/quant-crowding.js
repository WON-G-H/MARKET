(function () {
  'use strict';
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const data = () => window.MARKET_LEDGER?.quantCrowding || {snapshots:[],flowReports:[],methodology:{}};
  const signed = v => v == null ? '—' : (v > 0 ? '+' : '') + v.toFixed(2);
  const delta = (m, period) => m.comparisons.find(x => x.period === period)?.value == null ? null : Math.round((m.value - m.comparisons.find(x => x.period === period).value)*100)/100;
  function tabs(active) {
    return `<nav class="qc-tabs" aria-label="Quant 자료 계열"><a href="#quant?series=valuation" ${active==='valuation'?'aria-current="page"':''}>밸류에이션</a><a href="#quant?series=sector-factors" ${active==='sector-factors'?'aria-current="page"':''}>업종 이익·PER</a><a href="#quant?series=crowding" ${active==='crowding'?'aria-current="page"':''}>쏠림·수급</a></nav>`;
  }
  function chart(s) {
    const labels=['1개월 전','1주일 전',s.observedAt.slice(5).replace('-','/')];
    const values=s.markets.flatMap(m=>[...m.comparisons.map(x=>x.value),m.value]);
    const low=Math.floor(Math.min(...values)*10-1)/10,high=Math.ceil(Math.max(...values)*10+1)/10;
    const y=v=>18+(high-v)/(high-low)*151,x=i=>76+i*252;
    const grid=Array.from({length:5},(_,i)=>low+(high-low)*i/4);
    return `<svg class="qc-chart" viewBox="0 0 660 205" role="img" aria-label="KOSPI와 KOSDAQ 시장 쏠림 지표 비교">
    ${grid.map(v=>`<line x1="62" y1="${y(v)}" x2="600" y2="${y(v)}" class="qt-grid"/><text x="49" y="${y(v)+4}" text-anchor="end" class="qc-tick">${v.toFixed(2)}</text>`).join('')}
    ${labels.map((t,i)=>`<text x="${x(i)}" y="195" text-anchor="middle" class="qc-tick">${esc(t)}</text>`).join('')}
    ${s.markets.map((m,i)=>{const ps=[...['1개월 전','1주일 전'].map(p=>m.comparisons.find(c=>c.period===p)?.value??null),m.value];return `<g class="qc-line-${i}">${ps.map((v,n)=>n&&v!=null&&ps[n-1]!=null?`<line x1="${x(n-1)}" y1="${y(ps[n-1])}" x2="${x(n)}" y2="${y(v)}"/>`:'').join('')}${ps.map((v,n)=>v==null?'':`<circle cx="${x(n)}" cy="${y(v)}" r="5"><title>${m.label} ${labels[n]} ${signed(v)}</title></circle>`).join('')}</g>`}).join('')}</svg>`;
  }
  function render(query='') {
    const d=data(),params=new URLSearchParams(query),rows=d.snapshots.slice().sort((a,b)=>a.observedAt.localeCompare(b.observedAt));
    const s=rows.find(x=>x.observedAt===params.get('date'))||rows.at(-1);
    if(!s)return `<div class="qt-page">${tabs('crowding')}<h1>시장 쏠림·수급</h1><p>기록된 자료가 없습니다.</p></div>`;
    const flows=d.flowReports.slice().sort((a,b)=>b.end.localeCompare(a.end));
    const flow=flows.find(f=>f.id===params.get('flow'))||flows[0];
    return `<div class="qt-page" data-crowding-root>${tabs('crowding')}
    <header class="qt-header"><h1>쏠림·수급</h1><span class="qt-unit">미래에셋 · ${s.publishedAt} ${s.publishedTime} 게시</span></header>
    <div class="qt-toolbar">
      <label>관측일<select id="qc-date">${rows.slice().reverse().map(r=>`<option value="${r.observedAt}" ${r.id===s.id?'selected':''}>${r.observedAt}</option>`).join('')}</select></label>
      <button type="button" class="qt-button" id="qc-export">쏠림 CSV</button>
    </div>
    <section class="qt-section">
      <div class="qt-section-head"><h2>시장 쏠림</h2><span class="qt-unit">지표값 · 산식 미확인</span></div>
      <div class="qc-cards">${s.markets.map((m,i)=>`<article class="qc-card qc-market-${i}">
        <header><h3>${m.label}</h3><strong>${signed(m.value)}</strong></header>
        <div class="qc-card-change"><span>1주 Δ <b>${signed(delta(m,'1주일 전'))}</b></span><span>1개월 Δ <b>${signed(delta(m,'1개월 전'))}</b></span></div>
      </article>`).join('')}</div>
      <div class="qc-comparison"><div>
        <div class="qc-legend"><span><i class="qc-key qc-kospi"></i>KOSPI</span><span><i class="qc-key qc-kosdaq"></i>KOSDAQ</span></div>${chart(s)}
      </div><div class="qt-heatmap-scroll" tabindex="0" role="region" aria-label="시장별 쏠림 지표 비교 표">
        <table class="qc-table"><thead><tr><th>시장</th><th>1개월 전</th><th>1주일 전</th><th>${s.observedAt.slice(5)}</th><th>1주 Δ</th></tr></thead>
        <tbody>${s.markets.map(m=>`<tr><th scope="row">${m.label}</th><td>${signed(m.comparisons.find(c=>c.period==='1개월 전')?.value)}</td><td>${signed(m.comparisons.find(c=>c.period==='1주일 전')?.value)}</td><td>${signed(m.value)}</td><td>${signed(delta(m,'1주일 전'))}</td></tr>`).join('')}</tbody></table>
      </div></div>
    </section>
    <section class="qt-section">
      <div class="qt-section-head"><h2>상승폭이 컸던 업종</h2><span class="qt-unit">점수 미제공</span></div>
      <div class="qc-sector-chips">${s.sectorIncreaseMentions.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
    </section>
    ${flow?`<section class="qt-section">
      <div class="qt-section-head"><h2>주간 수급</h2><span class="qt-unit">억원</span></div>
      <div class="qt-toolbar qc-flow-toolbar"><label>매매 기간<select id="qc-flow">${flows.map(f=>`<option value="${esc(f.id)}" ${f.id===flow.id?'selected':''}>${f.start} ~ ${f.end.slice(5)}</option>`).join('')}</select></label><span class="qt-unit">${flow.publishedAt} 게시</span></div>
      <div class="qt-heatmap-scroll" tabindex="0" role="region" aria-label="주간 수급 표. 가로 스크롤 가능"><table class="qc-table qc-flow-table">
        <thead><tr><th>상품</th><th>시장 · 기간</th><th>주체</th><th>순매수</th><th>변화·범위</th></tr></thead>
        <tbody>${flow.rows.map(r=>`<tr><td>${esc(r.group)}</td><th scope="row">${esc(r.scope)}</th><td>${esc(r.actor)}</td><td class="qc-number">${r.value>0?'+':''}${r.value.toLocaleString('ko-KR')}</td><td>${esc(r.comparison)}</td></tr>`).join('')}</tbody>
      </table></div>
      <div class="qc-industry-flows">${flow.industryFlows.map(r=>`<p><strong>${esc(r.actor)} 업종 매매</strong><br>${r.items.map(([n,v])=>`${esc(n)} ${v>0?'+':''}${v.toLocaleString('ko-KR')}억`).join(' · ')}</p>`).join('')}</div>
    </section>`:''}
    <details class="qt-details"><summary>출처·산출 기준</summary><div class="qt-details-body">
      <p>${esc(d.methodology.note)} ${esc(d.methodology.comparison)} ${esc(d.methodology.missing)}</p>
      <p>${esc(s.verification)}. 업종은 원문 나열 순서를 따랐다.</p>
      <a href="${esc(s.url)}" target="_blank" rel="noopener">퀀트 Daily 원문 ↗</a>
      ${flow?`<p>${esc(flow.note)} 게시 ${flow.publishedAt} ${flow.publishedTime}.</p><a href="${esc(flow.url)}" target="_blank" rel="noopener">Flow Monitor 원문 ↗</a>`:''}
      <details class="qt-details"><summary>게시 문구</summary><pre class="qc-source">${esc(s.sourceText)}</pre></details>
    </div></details></div>`;
  }
  function bind(root) {
    for(const [id,key] of [['qc-date','date'],['qc-flow','flow']]){
      const select=root.querySelector('#'+id);
      if(!select)continue;
      select.onchange=()=>{
        const params=new URLSearchParams(location.hash.split('?')[1]);
        params.set('series','crowding');
        params.set(key,select.value);
        const query=params.toString();
        history.replaceState(null,'','#quant?'+query);
        root.innerHTML=render(query);
        bind(root);
        root.querySelector('#'+id).focus({preventScroll:true});
      };
    }
    const button=root.querySelector('#qc-export');if(button)button.onclick=()=>{
      const rows=[['계열','게시일','관측일','시장','구간','비교 구간 관측일','지표값','검증 상태']];
      data().snapshots.forEach(s=>s.markets.forEach(m=>{m.comparisons.forEach(p=>rows.push([data().seriesId,s.publishedAt,s.observedAt,m.label,p.period,p.observedAt||'',p.value,s.verification]));rows.push([data().seriesId,s.publishedAt,s.observedAt,m.label,'현재',s.observedAt,m.value,s.verification]);}));
      const csv='\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
      const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='quant-mirae-crowding.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
  }
  const previous=window.MarketQuant;
  window.MarketQuantSeriesTabs=tabs;
  window.MarketQuant={...previous,render(query=''){return new URLSearchParams(query).get('series')==='crowding'?render(query):previous.render(query);},bind(root){if(root.querySelector('[data-crowding-root]'))bind(root);else previous.bind(root);},search(query){const q=query.toLowerCase(),s=data().snapshots.at(-1),flow=data().flowReports.at(-1);return [...previous.search(query),...(s&&/quant|퀀트|쏠림|수급|kospi|kosdaq|운송|증권|호텔|에너지|미디어|유틸리티/i.test(q)?[{title:'시장·업종 쏠림과 주간 수급',summary:`미래에셋 · 쏠림 ${s.observedAt} 관측${flow?` · 수급 ${flow.start} ~ ${flow.end}`:''}`,url:'#quant?series=crowding'}]:[])];}};
})();
