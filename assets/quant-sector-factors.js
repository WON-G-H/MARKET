(function(){
  'use strict';
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const data=()=>window.MARKET_LEDGER.quantSectorFactors;
  const metrics={
    perZ:{label:'PER Z-Score',unit:'σ · 최근 36개월'},
    eps3mLog:{label:'EPS 3개월 변화',unit:'% · 12개월 선행 EPS 로그 변화'},
    revision27:{label:'2027F 리비전',unit:'% · 3개월'}
  };
  const fmt=(v,n=1)=>v==null?'—':(v>0?'+':'')+v.toFixed(n);
  function state(query){const p=new URLSearchParams(query),rows=data().snapshots.slice().sort((a,b)=>a.publishedAt.localeCompare(b.publishedAt));return {rows,s:rows.find(s=>s.publishedAt===p.get('date'))||rows.at(-1),metric:metrics[p.get('metric')]?p.get('metric'):'perZ',sector:p.get('sector')||'sector-3'};}
  function render(query=''){
    const st=state(query),{s,metric}=st,meta=metrics[metric],selected=s.rows.find(r=>r.id===st.sector)||s.rows[0];
    const maxValue=Math.max(...s.rows.map(r=>Math.abs(r[metric])));
    const bound=metric==='perZ'?Math.max(4,Math.ceil(maxValue)):Math.max(10,Math.ceil(maxValue/10)*10);
    const midpoint=Math.ceil(s.rows.length/2);
    const groups=[s.rows.slice(0,midpoint),s.rows.slice(midpoint)].filter(group=>group.length);
    return `<div class="qt-page" data-factor-root>${window.MarketQuantSeriesTabs('sector-factors')}
    <header class="qt-header"><h1>업종 이익·PER</h1><span class="qt-unit">신한 WI26</span></header>
    <div class="qt-toolbar">
      <label>발행일<select id="qf-date">${st.rows.slice().reverse().map(r=>`<option value="${r.publishedAt}" ${r.id===s.id?'selected':''}>${r.publishedAt}</option>`).join('')}</select></label>
      <label>차트 지표<select id="qf-metric">${Object.entries(metrics).map(([k,v])=>`<option value="${k}" ${k===metric?'selected':''}>${v.label}</option>`).join('')}</select></label>
      <button type="button" class="qt-button" id="qf-export">전체 CSV</button>
    </div>
    <section class="qf-selected" aria-live="polite">
      <div class="qt-section-head"><h2>${esc(selected.label)}</h2><span class="qt-unit">${esc(selected.classification)}</span></div>
      <div class="qf-metrics">
        <div><span>PER Z · 36개월</span><strong>${fmt(selected.perZ)}<small>σ</small></strong></div>
        <div><span>EPS 3개월 로그 변화</span><strong>${fmt(selected.eps3mLog)}<small>%</small></strong></div>
        <div><span>2027F 리비전 · 3개월</span><strong>${fmt(selected.revision27)}<small>%</small></strong></div>
        <div><span>외국인 20일 / 시총</span><strong>${fmt(selected.foreign20d,2)}<small>%</small></strong></div>
        <div><span>기관 20일 / 시총</span><strong>${fmt(selected.institution20d,2)}<small>%</small></strong></div>
      </div>
    </section>
    <section class="qt-section">
      <div class="qt-section-head"><h2>${meta.label} · ${s.rows.length}개 업종</h2><span class="qt-unit">${meta.unit}</span></div>
      <div class="qf-chart-grid">${groups.map(group=>`<div class="qf-bars">
        <div class="qf-axis"><span>업종</span><div><span>−${bound}</span><span>0</span><span>+${bound}</span></div><span>값</span></div>
        ${group.map(r=>{
          const v=r[metric],width=Math.abs(v)/bound*50;
          return `<button type="button" class="qf-row ${r.id===selected.id?'selected':''}" data-qf-sector="${r.id}" aria-pressed="${r.id===selected.id}" aria-label="${esc(r.label)} ${meta.label} ${fmt(v)} ${meta.unit}"><span>${esc(r.label)}</span><span class="qf-track"><i class="qf-zero"></i><i class="qf-bar ${v<0?'negative':'positive'}" style="left:${v<0?50-width:50}%;width:${width}%"></i></span><strong>${fmt(v)}</strong></button>`;
        }).join('')}
      </div>`).join('')}</div>
    </section>
    <details class="qt-details"><summary>업종별 원자료 표</summary><div class="qt-details-body">
      <div class="qt-heatmap-scroll" tabindex="0" role="region" aria-label="업종별 이익·PER·수급 표. 가로 스크롤 가능"><table class="qc-table qf-table">
        <caption class="qt-sr-only">${s.publishedAt} 발행 자료 · ${s.page}쪽</caption>
        <thead><tr><th>업종</th><th>EPS 3M 로그 (%)</th><th>가속도 로그</th><th>2027F 리비전 3M (%)</th><th>PER Z · 36개월</th><th>외국인 20일/시총 (%)</th><th>기관 20일/시총 (%)</th></tr></thead>
        <tbody>${s.rows.map(r=>`<tr><th scope="row">${esc(r.label)}</th><td>${fmt(r.eps3mLog)}</td><td>${fmt(r.accelerationLog)}</td><td>${fmt(r.revision27)}</td><td>${fmt(r.perZ)}</td><td>${fmt(r.foreign20d,2)}</td><td>${fmt(r.institution20d,2)}</td></tr>`).join('')}</tbody>
      </table></div>
    </div></details>
    <details class="qt-details"><summary>출처·산출 기준</summary><div class="qt-details-body">
      <p>${esc(s.title)} · ${esc(s.publisher)} · ${s.page}쪽<br>${esc(s.sourceFile)}</p>
      <p>${esc(s.dateBasis)} ${esc(data().methodology.note)} 업종 순서는 원문의 종합 스코어 배열을 따랐다.</p>
      <a href="${esc(s.sourceImage)}" target="_blank" rel="noopener"><img class="qf-source-image" src="${esc(s.sourceImage)}" alt="신한 WI26 ${s.publishedAt} 발행 자료 ${s.page}쪽 업종별 수치표" loading="lazy"></a>
    </div></details></div>`;
  }
  function bind(root){const update=(patch,focus)=>{const p=new URLSearchParams(location.hash.split('?')[1]||'');p.set('series','sector-factors');Object.entries(patch).forEach(([k,v])=>p.set(k,v));const q=p.toString(),scroll=scrollY;history.replaceState(null,'','#quant?'+q);root.innerHTML=render(q);bind(root);if(focus)root.querySelector('#'+focus)?.focus({preventScroll:true});scrollTo(0,scroll);};for(const [id,key]of[['qf-date','date'],['qf-metric','metric']])root.querySelector('#'+id).onchange=e=>update({[key]:e.target.value},id);root.querySelectorAll('[data-qf-sector]').forEach(b=>b.onclick=()=>update({sector:b.dataset.qfSector}));root.querySelector('#qf-export').onclick=()=>{const rows=[['계열','발행일','별도관측일','업종','EPS3M로그%','가속도로그','27F리비전3M%','PER Z 36개월','외국인20D/시총%','기관20D/시총%','출처','쪽']];data().snapshots.forEach(s=>s.rows.forEach(r=>rows.push([data().seriesId,s.publishedAt,s.observedAt||'',r.label,r.eps3mLog,r.accelerationLog,r.revision27,r.perZ,r.foreign20d,r.institution20d,s.sourceFile,s.page])));const csv='\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n'),url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='quant-shinhan-wi26-factors.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};}
  const old=window.MarketQuant;
  window.MarketQuant={...old,render(query=''){return !query||new URLSearchParams(query).get('series')==='sector-factors'?render(query):old.render(query);},bind(root){if(root.querySelector('[data-factor-root]'))bind(root);else old.bind(root);},search(query){const q=query.toLowerCase(),rows=data().snapshots.at(-1).rows,broad=/^(quant|퀀트|업종|per|per z|이익|리비전)$/.test(q);return [...old.search(query),...rows.filter(r=>broad||r.label.toLowerCase().includes(q)).map(r=>({title:r.label+' · 업종 이익·PER Z(36개월)',summary:'신한 WI26 · 2026-12-02 발행 · EPS 로그변화·2027F 리비전·시총 대비 수급',url:'#quant?series=sector-factors&sector='+r.id}))];}};
})();
