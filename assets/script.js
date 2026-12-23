(function(){
const ledger=window.MARKET_LEDGER||{};
const flatten=o=>Object.values(o||{}).flat();
const data={
 dashboard:ledger.core?.dashboard,
 daily:flatten(ledger.daily).sort((a,b)=>a.date.localeCompare(b.date)),
 dailyAddenda:ledger.dailyAddenda||{},
 weekly:flatten(ledger.weekly),
 cardNews:ledger.cardNews,
 macro:ledger.macro?.current||[],
 macroReports:[...(ledger.macroReports?.items||[]),...(ledger.macroReports?.topicReports||[]).map(r=>({...r,tags:[r.category],institution:'Market Ledger',type:'파트별 보고서'}))],
 macroEvents:ledger.macroEvents?.events||[],
 macroTrader:ledger.macroTrader?.items||[],
 korea:ledger.korea?.current,
 ideas:ledger.ideas?.items||[],
 scheduledEvents:ledger.calendarLive?.events||flatten(ledger.calendar),
 decisions:ledger.portfolio?.decisions||[]
};
const researchAsOf=document.getElementById('researchAsOf');
if(researchAsOf){
 const checkedAt=new Date(ledger.marketLive?.checkedAt||'');
 researchAsOf.textContent=Number.isNaN(checkedAt.getTime())?'확인 필요':new Date(checkedAt.getTime()+9*60*60*1000).toISOString().slice(0,16).replace('T',' ')+' KST';
 researchAsOf.title='시장데이터 수집 확인 시각입니다. 개별 지표의 관측일과 수집 실패 여부는 각 항목에서 확인하세요.';
}
const content=document.getElementById('content'),nav=[...document.querySelectorAll('.nav-item')];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags=a=>`<div class="tags">${a.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}</div>`;
const head=(label,title,desc,chip='')=>`<div class="page-head"><div><div class="eyebrow">${esc(label)}</div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div>${chip?`<span class="date-chip">${esc(chip)}</span>`:''}</div>`;
const briefingMetrics=[
 ['kospi','KOSPI',''],['kosdaq','KOSDAQ',''],['fx','USD/KRW','원 · 매매기준율'],['us_treasury_10y','미국 10년물','국채 CMT'],
 ['wti','WTI','달러/배럴'],['vix','VIX',''],['disparity','20일 이격도','KOSPI'],['foreign','KOSPI 외국인 현물','억원']
];
const kstClock=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',dateStyle:'short',timeStyle:'short'});
const metricNumber=value=>value==null||String(value).trim()===''?NaN:Number(String(value).replace(/[,%\s]/g,''));

function briefingInfo(id,label,content,dot=''){
 return `<div class="brief-info"><button type="button" class="brief-info-trigger${dot?' brief-status-trigger '+dot:''}" aria-label="${esc(label)}" aria-controls="${id}" aria-expanded="false" data-brief-info="${id}">${dot?'<span aria-hidden="true"></span>':'ⓘ'}</button><div class="brief-tooltip" id="${id}" hidden>${content}</div></div>`;
}
function briefingDataStatus(){
 const status=ledger.core?.marketDataStatus;
 const warnings=status?.warnings||[];
 const stamp=new Date(status?.checkedAt||'');
 const marketIssues=status?.status!=='success'||warnings.length>0;
 const calendarIssues=ledger.calendarLive?.status!=='success';
 const captions=[status?.status==='failed'?'시세 수집 실패 · 직전 값 유지':marketIssues?'일부 시세 미갱신':'시세 수집 완료'];
 if(Number.isFinite(stamp.getTime()))captions.push(kstClock.format(stamp)+' KST');
 captions.push(...warnings);
 if(calendarIssues)captions.push('일정 수집 일부 누락');
 return briefingInfo('brief-data-status','데이터 수집 상태',captions.map(x=>`<p>${esc(x)}</p>`).join(''),marketIssues||calendarIssues?'attention':'ready');
}
function briefingMetricState(id,m){
 if(!m?.current)return ['미수집','neutral','표시할 관측값 없음'];
 if(m.collectionState==='failed'||m.collectionState==='stale')return ['갱신 보류','risk','마지막으로 수집된 관측값'];
 const value=metricNumber(m.numericCurrent??m.current), pct=metricNumber(m.changePct);
 if(id==='vix'&&Number.isFinite(value))return value<=15?['안정','calm','VIX 15 이하']:
  value>=20?['변동성 경계','risk','VIX 20 이상']:['보통','neutral','VIX 15 초과·20 미만'];
 if(id==='disparity'&&Number.isFinite(value))return value>=104?['단기 과열','risk','KOSPI 20일 이격도 104 이상']:
  value<=96?['단기 침체','risk','KOSPI 20일 이격도 96 이하']:['평균권','neutral','KOSPI 20일 이격도 96 초과·104 미만'];
 if(id==='foreign'&&Number.isFinite(value))return value>0?['순매수','up','외국인 순매수 금액이 양수']:
  value<0?['순매도','down','외국인 순매수 금액이 음수']:['수급 중립','neutral','외국인 순매수 0원'];
 const move=id==='us_treasury_10y'?metricNumber(String(m.change||'').replace(/\s*bp$/i,'')):pct;
 if(!Number.isFinite(move))return ['비교값 없음','neutral','직전 관측 대비 변동률 미제공'];
 if(id==='fx'&&move>=0.75)return ['원화 약세','risk','USD/KRW +0.75% 이상'];
 if(id==='fx'&&move<=-0.75)return ['원화 강세','calm','USD/KRW -0.75% 이하'];
 const threshold=id==='us_treasury_10y'?5:id==='wti'?3:id==='fx'?0.75:2;
 const scale=id==='us_treasury_10y'?'bp':'%';
 if(id!=='fx'&&move>=threshold)return [id==='us_treasury_10y'?'금리 상승':'급등','up',`직전 관측 대비 +${threshold}${scale} 이상`];
 if(id!=='fx'&&move<=-threshold)return [id==='us_treasury_10y'?'금리 하락':'급락','down',`직전 관측 대비 -${threshold}${scale} 이하`];
 return ['보통','neutral',`직전 관측 대비 등락 폭 ${threshold}${scale} 미만`];
}
function briefingMetric([id,label,unit],metric){
 const m=metric||{};
 const [status,tone,rule]=briefingMetricState(id,m);
 const paired=id==='disparity'&&m.current?.match(/^KOSPI\s+([\d.,]+)\s*\/\s*KOSDAQ\s+([\d.,]+)$/);
 const value=paired?paired[1]:m.current;
 const change=paired?`KOSDAQ ${paired[2]}`:m.changePct||m.change;
 const details=[m.unit,m.asOf,m.previous&&`${m.previousLabel||'이전 관측'} ${m.previous}${m.previousAsOf?' · '+m.previousAsOf:''}`,paired&&m.change,m.collectionNote,rule].filter(Boolean);
 const source=m.sourceUrl?`<a href="${esc(m.sourceUrl)}" target="_blank" rel="noreferrer">${esc(m.source||'원자료')} ↗</a>`:esc(m.source||'출처 미등록');
 return `<article class="brief-metric" data-brief-metric="${id}"><div class="brief-metric-head"><h3>${label}</h3>${briefingInfo('brief-source-'+id,label+' 출처와 배지 기준',`<p>${source}</p>${details.map(x=>`<p>${esc(x)}</p>`).join('')}`)}</div><div class="brief-number"><strong>${esc(value||'—')}</strong>${unit&&value?`<small>${unit}</small>`:''}</div><div class="brief-metric-state"><span class="brief-badge ${tone}">${status}</span>${change?`<span class="brief-move ${paired?'':esc(m.direction)}">${esc(change)}</span>`:''}</div>${m.observationDate?`<time datetime="${esc(m.observationDate)}">${esc(m.observationDate)}</time>`:''}</article>`;
}
function briefingSchedule(now){
 const [today,time]=kstClock.format(now).split(' ');
 const sunday=new Date(today+'T00:00:00Z');
 sunday.setUTCDate(sunday.getUTCDate()+(7-sunday.getUTCDay())%7);
 const weekEnd=sunday.toISOString().slice(0,10);
 const events=data.scheduledEvents.map(event=>({event,time:event.kst?.match(/\b\d{2}:\d{2}\b/)?.[0]||''}));
 const next=events.filter(({event,time:scheduled})=>event.date>=today&&event.date<=weekEnd&&event.importance>=2&&
  !/발표 완료|예정시각 경과/.test(event.status||'')&&!(event.date===today&&scheduled&&scheduled<time))
  .sort((a,b)=>b.event.importance-a.event.importance||a.event.date.localeCompare(b.event.date)||a.time.localeCompare(b.time)).slice(0,3)
  .sort((a,b)=>a.event.date.localeCompare(b.event.date)||a.time.localeCompare(b.time));
 return next.length?next.map(({event:e,time})=>`<button type="button" class="brief-action-row" data-event="${esc(e.id)}"><time datetime="${esc(e.date)}">${esc(e.date.slice(5).replace('-','/'))}${time?' · '+time:''}</time><strong>${esc(e.title)}</strong><span class="brief-arrow" aria-hidden="true">↗</span></button>`).join(''):'<p class="brief-empty">이번 주에 남은 주요 일정이 등록되지 않았습니다.</p>';
}
function dashboard(){
 const latest=data.weekly.reduce((current,w)=>!current||w.week>current.week?w:current,null);
 const sum=latest?.executiveSummary||{};
 const daily=data.daily.at(-1);
 const metrics=new Map((data.dashboard?.primaryMetrics||[]).map(m=>[m.id,m]));
 const cases=data.macroEvents.slice().sort((a,b)=>b.eventDate.localeCompare(a.eventDate)||(b.recordedAt||'').localeCompare(a.recordedAt||'')).slice(0,2);
 const caseLinks=cases.map(e=>`<a class="brief-action-row" href="#macro-events/${encodeURIComponent(e.id)}"><time datetime="${esc(e.eventDate)}">${esc(e.eventDate.slice(5).replace('-','/'))}</time><strong>${esc(e.title)}</strong>${e.summary?.length?`<p>${esc(e.summary[1]||e.summary[0])}</p>`:''}<span class="brief-arrow" aria-hidden="true">↗</span></a>`).join('');
 return `<div class="market-briefing"><section class="brief-hero" aria-labelledby="brief-title"><div class="brief-hero-top"><h1 id="brief-title">오늘의 시장 스탠스</h1>${briefingDataStatus()}</div>
 ${latest?`<div class="brief-regime"><a href="#weekly/${esc(latest.week)}" class="brief-regime-badge">${esc(sum.regime||latest.headline||latest.title||latest.week)} <span aria-hidden="true">↗</span></a><time datetime="${esc(latest.periodEnd)}">Weekly ${esc(latest.week)}</time></div>`:''}
 ${daily?`<div class="brief-daily"><time datetime="${esc(daily.date)}">Daily Log · ${esc(daily.date)}</time><h2><a href="#daily/${esc(daily.date)}">${esc(daily.title)} <span aria-hidden="true">↗</span></a></h2>${daily.lead?.[0]?`<p>${esc(daily.lead[0])}</p>`:''}</div>`:''}
 ${sum.stance?`<div class="brief-stance"><b>운용 스탠스</b><p>${esc(sum.stance)}</p></div>`:''}</section>
 <section class="brief-metrics" aria-labelledby="brief-metrics-title"><h2 id="brief-metrics-title">핵심 시장지표</h2><div class="brief-metric-grid">${briefingMetrics.map(spec=>briefingMetric(spec,metrics.get(spec[0]))).join('')}</div></section>
 <div class="brief-actions"><section class="brief-action"><header><h2>이번 주 남은 일정</h2></header>${briefingSchedule(new Date())}</section>
 <section class="brief-action"><header><h2>최신 시장 사건</h2><a href="#macro-events">Casebook ↗</a></header>${caseLinks||'<p class="brief-empty">등록된 사건이 없습니다.</p>'}</section></div>
 ${calendarDialog()}</div>`;
}
function dailyArchive(items){const groups={};items.forEach(x=>(groups[x.month]??=[]).push(x));return `<div class="archive">${Object.entries(groups).map(([month,logs])=>`<section class="archive-month"><div class="archive-month-title">${month}</div><div>${logs.map(x=>`<button class="archive-row" data-log="${x.date}"><time>${x.date.slice(5).replace('-','.')}</time><span><b>${x.title}</b><small>${x.lead[0]}</small></span><i>보고서 보기 →</i></button>`).join('')}</div></section>`).join('')}</div>`}
function daily(){return head('DAILY RESEARCH ARCHIVE','Daily Research','날짜별 사건을 데이터 → 원인 → 전달경로 → 시장반응 → 투자판단의 순서로 기록합니다.',`${data.daily.length} REPORTS`)+dailyArchive(data.daily.slice().reverse())}

function macroTraderRows(items){
 const months=new Map();
 for(const entry of items.slice().sort((a,b)=>b.date.localeCompare(a.date)||(b.time||'').localeCompare(a.time||''))){
  const month=entry.date.slice(0,7);
  if(!months.has(month))months.set(month,[]);
  months.get(month).push(entry);
 }
 return [...months].map(([month,entries])=>{
  const [year,number]=month.split('-');
  const rows=entries.map(entry=>`<a class="archive-row mt-row" href="#macro-trader/${encodeURIComponent(entry.id)}">
   <time datetime="${esc(entry.date)}">${esc(entry.date.slice(5).replace('-','.'))}</time>
   <span><b>${esc(entry.title)}</b><small>${esc(entry.summary)}</small></span>
   <span class="mt-topic">${esc(entry.topic)}</span>
  </a>`).join('');
  return `<section class="archive-month"><div class="archive-month-title">${esc(year)}년 ${Number(number)}월</div><div>${rows}</div></section>`;
 }).join('');
}

let macroTraderArchiveHash='#macro-trader';
const matchMacroTrader=(entry,query)=>[
 entry.title,entry.originalTitle,entry.topic,entry.date,entry.summary,entry.source,entry.original,...entry.tags
].some(value=>value.toLowerCase().includes(query));

function macroTraderResults(query,topic){
 const matches=data.macroTrader.filter(entry=>(!topic||entry.topic===topic)&&matchMacroTrader(entry,query.trim().toLowerCase()));
 return matches.length?macroTraderRows(matches):'<div class="empty">일치하는 글이 없습니다.</div>';
}

function macroTraderArchive(query=''){
 const params=new URLSearchParams(query);
 const q=params.get('q')||'';
 const topics=[...new Set(data.macroTrader.map(entry=>entry.topic))].sort((a,b)=>a.localeCompare(b,'ko'));
 const topic=topics.includes(params.get('topic'))?params.get('topic'):'';
 macroTraderArchiveHash='#macro-trader'+(query?'?'+query:'');
 return head('텔레그램 리서치','Macro Trader','날짜별 핵심 요약과 텔레그램 원문을 읽을 수 있습니다.')+`
  <form class="mt-filters" id="macroTraderFilters" role="search" aria-label="Macro Trader 글 찾기">
   <div class="mt-field"><label for="macroTraderSearch">키워드</label><input id="macroTraderSearch" type="search" name="q" value="${esc(q)}" placeholder="제목, 키워드, 원문 검색"></div>
   <div class="mt-field"><label for="macroTraderTopic">주제</label><select id="macroTraderTopic" name="topic"><option value="">전체 주제</option>${topics.map(item=>`<option value="${esc(item)}"${item===topic?' selected':''}>${esc(item)}</option>`).join('')}</select></div>
  </form>
  <div id="macroTraderResults" class="archive">${macroTraderResults(q,topic)}</div>`;
}

function bindMacroTraderFilters(){
 const form=content.querySelector?.('#macroTraderFilters');
 if(!form)return;
 const query=form.elements.namedItem('q'),topic=form.elements.namedItem('topic');
 const results=content.querySelector('#macroTraderResults');
 const update=()=>{
  const params=new URLSearchParams();
  if(query.value.trim())params.set('q',query.value.trim());
  if(topic.value)params.set('topic',topic.value);
  macroTraderArchiveHash='#macro-trader'+(params.size?'?'+params:'');
  window.history.replaceState(null,'',macroTraderArchiveHash);
  results.innerHTML=macroTraderResults(query.value,topic.value);
 };
 form.onsubmit=event=>{event.preventDefault();update()};
 query.oninput=update;
 topic.onchange=update;
}

function macroTraderDetail(id){
 const back=`<a class="text-link back-link" href="${esc(macroTraderArchiveHash)}">← Macro Trader</a>`;
 const entry=data.macroTrader.find(item=>item.id===id);
 if(!entry)return back+'<div class="empty">글을 찾을 수 없습니다.</div>';
 const pdf=/^data\/macro-trader\/sources\/[a-z0-9.-]+\.pdf$/.test(entry.sourceDocument||'')?entry.sourceDocument:'';
 const raw=entry.original.split(/\r?\n(?:[ \t\u2800]*\r?\n)+/).map(text=>
  `<p>${esc(text).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')}</p>`
 ).join('');
 return back+`<article class="research-paper mt-paper">
  <header class="paper-head">
   <div class="paper-series">Macro Trader · ${esc(entry.topic)}</div>
   <h1>${esc(entry.title)}</h1>
   <p class="mt-metadata">${entry.dateBasis?esc(entry.dateBasis)+' ':''}<time datetime="${esc(entry.date+(entry.time?'T'+entry.time+'+09:00':''))}">${esc(entry.date)}${entry.time?' '+esc(entry.time)+' KST':''}</time> · ${esc(entry.source)}</p>
   ${tags(entry.tags)}
  </header>
  <section class="paper-section lead-section"><div><h2>핵심 요약</h2><p>${esc(entry.summary)}</p>
   ${entry.points.map(point=>`<h3>${esc(point.title)}</h3><p>${esc(point.text)}</p>`).join('')}
  </div></section>
  <section class="paper-section"><div><h2>해석할 때 볼 점</h2><p>${esc(entry.limits)}</p></div></section>
  <section class="paper-section"><div><h2>${pdf?'PDF 원문':entry.excerpt?'텔레그램 발췌':'텔레그램 원문'}</h2>
   ${pdf?`<p><a class="text-link" href="${esc(pdf)}" target="_blank" rel="noopener noreferrer">원본 PDF 열기 ↗</a></p>`:''}<details class="mt-original">
   <summary>${pdf?'검색용 텍스트 펼치기':entry.excerpt?'발췌문 펼치기':'전문 펼치기'}</summary><div><h3>${esc(entry.originalTitle)}</h3>${raw}<p class="mt-metadata">• ${esc(entry.source)}.</p></div>
  </details></div></section>
 </article>`;
}

function reportNav(date){const idx=data.daily.findIndex(x=>x.date===date),prev=data.daily[idx-1],next=data.daily[idx+1];return `<div class="report-nav">${prev?`<button data-log="${prev.date}">← ${prev.date.slice(5).replace('-','월 ')}일</button>`:'<span></span>'}<b>${date}</b>${next?`<button data-log="${next.date}">${next.date.slice(5).replace('-','월 ')}일 →</button>`:'<span></span>'}</div>`}
function dailyDetail(date){const x=data.daily.find(v=>v.date===date),a=data.dailyAddenda[date];return `<button class="text-link back-link" data-jump="daily">← Daily Research</button><article class="research-paper">${reportNav(date)}<header class="paper-head"><div class="paper-series">DAILY PORTFOLIO RESEARCH REPORT</div><h1>${x.date.replaceAll('-','.')}<br>${x.title}</h1>${tags(x.tags)}</header><section class="paper-section lead-section"><div class="section-number">01</div><div><h2>당일 핵심 시황</h2>${x.lead.map(p=>`<p>${p}</p>`).join('')}</div></section>${x.report.map(s=>`<section class="paper-section"><div class="section-number">${s.no}</div><div><h2>${s.title}</h2>${s.paragraphs.map(p=>`<p>${p}</p>`).join('')}</div></section>`).join('')}<section class="paper-section"><div class="section-number">08</div><div><h2>오늘 무엇이 달라졌는가</h2><h3>유지된 판단</h3>${bullets(a.changes.maintained)}<h3 class="subhead">새롭게 확인된 변화</h3>${bullets(a.changes.new)}</div></section><section class="paper-section"><div class="section-number">09</div><div><h2>현재 시장 판단</h2>${paragraphs(a.assessment)}</div></section><section class="paper-section"><div class="section-number">10</div><div><h2>운용 함의</h2>${bullets(a.implications)}</div></section><section class="paper-section watch-section"><div class="section-number">11</div><div><h2>다음 거래일 체크포인트</h2><ol>${x.watch.map(v=>`<li>${v}</li>`).join('')}</ol></div></section><section class="paper-section conclusion-section"><div class="section-number">12</div><div><h2>최종 결론</h2><p>${a.conclusion}</p></div></section>${reportNav(date)}</article>`}

function weeklyArchive(items){const groups={};items.slice().sort((a,b)=>b.week.localeCompare(a.week)).forEach(w=>(groups[w.week.slice(0,4)]??=[]).push(w));return Object.entries(groups).sort((a,b)=>b[0].localeCompare(a[0])).map(([year,list])=>`<section class="archive-month"><div class="archive-month-title">${esc(year)}</div><div class="archive-list">${list.map(w=>`<button class="archive-row" data-week="${esc(w.week)}"><time>${esc(w.week)}<small>${esc(w.period)}</small></time><span><b>${esc(w.title||w.headline)}</b><small>${esc(w.executiveSummary?.regime||(w.themes||[]).join(' · '))}</small></span><i>보고서 보기 →</i></button>`).join('')}</div></section>`).join('')}
function weekly(){return head('WEEKLY RESEARCH ARCHIVE','Weekly Report','지난 판단, 이번 주 변화, 다음 주 검증 조건을 주차별로 복기합니다.',data.weekly.length+' REPORTS')+(data.weekly.length?weeklyArchive(data.weekly):'<div class="empty">아직 주간보고서가 없습니다.</div>')}
function weeklyNav(w){const ordered=data.weekly.slice().sort((a,b)=>a.week.localeCompare(b.week)),index=ordered.findIndex(v=>v.week===w.week),prev=ordered[index-1],next=ordered[index+1];return `<nav class="report-nav" aria-label="주간보고서 이동">${prev?`<button data-week="${prev.week}">← ${prev.week}</button>`:'<span>이전 보고서 없음</span>'}<b>${w.week}</b>${next?`<button data-week="${next.week}">${next.week} →</button>`:'<span>다음 보고서 없음</span>'}</nav>`}
const weeklyText=a=>(Array.isArray(a)?a:a?.paragraphs||[]).map(p=>`<p>${esc(p)}</p>`).join('');
const weeklyFields=(x,labels)=>Object.entries(labels).filter(([k])=>x?.[k]!=null).map(([k,l])=>`<h3>${esc(l)}</h3>${weeklyText(Array.isArray(x[k])?x[k]:[x[k]])}`).join('');
function weeklyReview(w){const prior=data.weekly.filter(x=>x.week<w.week).sort((a,b)=>b.week.localeCompare(a.week))[0];if(!prior)return `<p>${esc(w.hypothesisReview?.reason||'직전 Weekly가 없어 복기할 가설이 없습니다.')}</p>`;return `<button class="text-link" data-week="${prior.week}">직전 ${prior.week} →</button>`+(prior.nextWeekHypotheses||[]).map(h=>{const r=(w.hypothesisReview?.items||[]).find(x=>x.hypothesisId===h.id);return `<div class="weekly-note"><h3>${esc(h.title)} · ${esc(r?.verdict||'미확인')}</h3><p>사전 확인 조건: ${esc(h.confirmation)}</p><p>사전 반증 조건: ${esc(h.falsification)}</p><p>결과 근거: ${esc(r?.evidence||'이번 주 판정 근거 미등록')}</p><p>맞거나 틀린 이유: ${esc(r?.reason||'추가 검토 필요')}</p><p>놓친 변수: ${esc(r?.missedVariables||'추가 검토 필요')}</p></div>`}).join('')}
function weeklyChangeReview(w){const prior=data.weekly.filter(x=>x.week<w.week).sort((a,b)=>b.week.localeCompare(a.week))[0];if(!prior)return '';const rows=(prior.changeBoard||[]).map(item=>{const r=(w.changeBoardReview?.items||[]).find(x=>x.topic===item.topic);return {topic:item.topic,prior:item.assessment,state:r?.state||'미확인',evidence:r?.evidence||'이번 주 판정 근거 미등록',assessment:r?.assessment||'추가 검토 필요'}});return `<h3>직전 Change Board 복기</h3>${weeklyTable(rows,[['topic','직전 항목'],['prior','직전 판단'],['state','판정'],['evidence','이번 주 근거'],['assessment','현재 평가']])}`}
function weeklyTable(rows,columns){if(!rows?.length)return '';return `<div class="weekly-table-wrap"><table class="weekly-data-table"><thead><tr>${columns.map(([,label])=>`<th>${esc(label)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${columns.map(([key])=>`<td>${esc(row[key])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function weeklyExecutive(sum){const cells=[['현재 Regime',sum.regime],['시스템 유동성',sum.liquidity],['시장 금융여건',sum.financialConditions],['운용 스탠스',sum.stance],['Regime 유지 조건',sum.regimeHold],['Regime 붕괴 조건',sum.regimeBreak]].filter(([,v])=>v);return weeklyText([sum.oneLine])+`<h3>이번 주 핵심 변화</h3><ul>${(sum.changes||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="weekly-executive-grid">${cells.map(([label,value])=>`<div><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`).join('')}</div><div class="weekly-executive-notes">${weeklyFields(sum,{liquidityReason:'시스템 유동성 근거',financialConditionsReason:'시장 금융여건 근거'})}</div>`}
function weeklyMarketShocks(w){return weeklyText(w.marketShockNarrative||[])+(w.marketShocks||[]).map(e=>{const dates=[e.eventDate&&`발생 ${e.eventDate}`,e.koreaAttributionDate&&`한국 반영 ${e.koreaAttributionDate}`,e.window].filter(Boolean);const related=(ledger.macroEvents?.events||[]).some(x=>x.id===e.casebookId);return `<div class="weekly-market-event"><h3>${esc(e.title)}</h3>${dates.length?`<p class="snapshot-note">${esc(dates.join(' · '))}</p>`:''}${weeklyText(e.paragraphs||[])}${related?`<a class="text-link" href="#macro-events/${esc(e.casebookId)}">사건의 전체 기록 →</a>`:''}</div>`}).join('')}
function weeklyHypotheses(w){const rows=(w.nextWeekHypotheses||[]).map(h=>({priority:h.priority||'Secondary',title:h.title,confirmation:h.confirmation,falsification:h.falsification,assets:h.assets}));const table=weeklyTable(rows,[['priority','우선순위'],['title','가설'],['confirmation','확인 조건'],['falsification','반증 조건'],['assets','핵심 자산']]);const detail=(w.nextWeekHypotheses||[]).filter(h=>(h.priority||'Secondary')==='Primary').map(h=>`<div class="weekly-note weekly-hypothesis-detail" id="${esc(h.id)}"><h3><span class="weekly-priority primary">Primary</span>${esc(h.title)}</h3>${weeklyText([h.claim])}${weeklyFields(h,{evidence:'현재 근거',path:'시장 전달경로',reviewWindow:'복기 기간'})}</div>`).join('');return table+detail}
function weeklyEvents(w){const rows=(w.nextWeekEvents||[]).map(e=>{const linked=(e.hypothesisIds||[]).map(id=>(w.nextWeekHypotheses||[]).find(h=>h.id===id)?.title).filter(Boolean);return {date:`${e.date} · ${e.kst||''}`,event:e.title,importance:'★'.repeat(Number(e.importance)||0),comparison:`${e.consensus||'—'} / ${e.previous||'—'}`,check:(e.checkpoints||[]).join(' · '),linked:linked.join(' · ')||'—'}});return weeklyTable(rows,[['date','날짜 / 시간'],['event','이벤트'],['importance','중요도'],['comparison','예상 / 이전'],['check','핵심 확인점'],['linked','연결 가설']])+weeklyText(w.nextWeekEventNarrative||[])}
function weeklyDetail(id){const w=data.weekly.find(x=>x.week===id);if(!w)return '<div class="empty">해당 주간보고서를 찾을 수 없습니다.<button data-jump="weekly">아카이브로 돌아가기</button></div>';
const sum=w.executiveSummary||{},section=(n,title,body)=>`<section class="paper-section" id="weekly-section-${n}"><div class="section-number">${n}</div><div><h2>${title}</h2>${body}</div></section>`;
let html=`<button class="text-link back-link" data-jump="weekly">← Weekly 아카이브</button><article class="research-paper">${weeklyNav(w)}<header class="paper-head"><div class="paper-series">${esc(w.week)} 주간 운용보고서</div><h1>${esc(w.title||w.headline)}</h1><p>기간: ${esc(w.period)} · 작성 ${esc(w.updatedAt)}</p><p>${esc(w.coverage)}</p></header>`;
html+=section('00','Executive Summary',weeklyExecutive({...sum,oneLine:sum.oneLine||w.coreNarrative?.[0]}));
html+=section('01','Weekly Change Board',weeklyTable(w.changeBoard,[['topic','항목'],['before','이전 판단'],['after','이번 주 변화'],['cause','변화 원인'],['marketImpact','시장 영향'],['assessment','현재 판단'],['state','상태'],['confidence','확신도']])+weeklyChangeReview(w));
html+=section('02','이번 주 핵심 서사',weeklyText(w.coreNarrativeLong||w.coreNarrative||[])+`<div class="weekly-note"><h3>판단의 기준</h3>${weeklyText([w.coreChanges?.baseline||''])}</div>`+'<h3>직전 Weekly 가설 복기</h3>'+weeklyReview(w)+'<details><summary>주중 가격과 사건의 순서</summary>'+weeklyText((w.timeline||[]).map(x=>x.date+' · '+x.text))+'</details>');
html+=section('03','금리 · Fed · 달러',weeklyTable(w.ratesTable,[['item','지표'],['previous','이전'],['current','현재'],['change','변화'],['read','해석']])+weeklyText(w.ratesDollar||[])+`<div class="weekly-note"><h3>금리 분해 원칙</h3>${weeklyText([w.rateDecomposition||''])}</div>`);
html+=Array.isArray(w.marketShocks)?section('04','이번 주 시장 충격과 주요 사건',weeklyMarketShocks(w)):section('04','유동성 · 재정 · 금융여건',weeklyTable(w.liquidityTable,[['item','지표'],['previous','이전'],['current','현재'],['change','변화'],['read','시장 의미']])+weeklyText(w.liquidity||[]));
html+=section('05','성장 · 고용 · 인플레이션',weeklyText(w.growthInflation||[]));
html+=section('06','원자재 · 공급측 인플레이션',weeklyText(w.commodities||[]));
html+=section('07','글로벌 위험자산',weeklyTable(w.riskAssetTable,[['item','자산'],['previous','이전'],['current','현재'],['change','변화'],['read','해석']])+weeklyText(w.globalRiskAssets||[]));
html+=section('08','일본 · 중국 · 기타 글로벌 변수',weeklyText(w.globalVariables||[]));
html+=section('09','한국시장',weeklyText(w.koreaMarket||[]));
html+=section('10','산업 및 기업',weeklyText(w.industries||[]));
html+=section('11','전문가 · 리포트 · 커뮤니티 해석',weeklyText(w.validationNarrative||[]));
html+=section('12','Portfolio / 운용 판단',weeklyFields(w.portfolio,{review:'시장 판단과 포트폴리오 정합성',correct:'유효했던 판단',incorrect:'틀린 판단 점검',risks:'핵심 노출 위험',stance:'운용 방향',changeCondition:'변경 조건'})+'<button class="text-link" data-jump="portfolio">Portfolio / Decision Log →</button>');
html+=section('13','다음 주 핵심 가설',weeklyHypotheses(w));
html+=section('14','Scenario Map',weeklyText([w.scenarioMap?.note||'조건부 시나리오'])+`<div class="weekly-table-wrap"><table><thead><tr>${['성장 / 물가','물가 둔화','물가 재가속'].map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${['성장 견조','성장 둔화'].map(g=>'<tr><th>'+g+'</th>'+['물가 둔화','물가 재가속'].map(p=>{const s=(w.scenarioMap?.scenarios||[]).find(x=>x.growth===g&&x.inflation===p);return '<td>'+(s?'<h3>'+esc(s.name)+'</h3>'+weeklyFields(s,{rates:'Rates',dollar:'Dollar',equities:'Equities',korea:'Korea',portfolio:'Portfolio'}):'시나리오 미등록')+'</td>'}).join('')+'</tr>').join('')}</tbody></table></div>`);
html+=section('15','다음 주 이벤트 및 체크포인트',weeklyEvents(w));
html+=section('16','최종 운용 판단',weeklyFields(w.conclusion,{environment:'현재 시장 환경',bullCase:'Bull Case',bearCase:'Bear Case',mainRisk:'가장 중요한 리스크',keyVariable:'가장 중요한 확인 변수',stance:'Portfolio stance',principle:'다음 주 운용 원칙'}));
html+=`<footer class="paper-head"><h2>데이터 기준과 출처</h2><p>${esc(w.verificationNote)}</p>${(w.sourceDates||[]).map(d=>`<button class="text-link" data-log="${d}">${d} Daily →</button>`).join(' · ')}<ul>${(w.sources||[]).map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noreferrer">${esc(s.title||s.name)}</a></li>`).join('')}</ul></footer>${weeklyNav(w)}</article>`;return html}

function liveMarketTable(title,ids){
 const live=ledger.marketLive;if(!live)return '';
 const rows=ids.map(id=>live.cards[id]).filter(Boolean);if(!rows.length)return '';
 const freq={daily:'일별',weekly:'주별',monthly:'월별',annual:'연별'};
 return `<section class="card table-card live-market"><h3 class="table-title">${esc(title)}</h3><div class="live-table-scroll"><table><thead><tr><th>지표</th><th>최근값 · 단위</th><th>이전 관측 대비</th><th>관측일·기간 / 출처</th></tr></thead><tbody>${rows.map(m=>`<tr><td>${esc(m.label)}</td><td>${esc(m.current||'확인 필요')}<small>${esc(m.unit)}</small></td><td>${esc(m.change||'—')} ${esc(m.changePct||'')}<small>${m.previousAsOf?'이전 '+esc(m.previousAsOf):''}</small></td><td><a href="${esc(m.sourceUrl)}" target="_blank" rel="noreferrer">${esc(m.observationDate||'미확보')} · ${esc(freq[m.frequency]||'일별')} ↗</a><small class="metric-collection ${esc(m.collectionState)}">${esc(m.collectionNote||'자동 수집')}</small></td></tr>`).join('')}</tbody></table></div></section>`;
}
function liveMarketStamp(){
 const live=ledger.marketLive;if(!live)return '';
 const stamp=new Date(live.checkedAt).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',hour12:false});
 return `<div class="dashboard-data-status"><span>자동 수집 데이터 · 확인 ${esc(stamp)} KST</span><span>각 지표의 관측일·공표 주기는 서로 다릅니다.</span>${(live.warnings||[]).map(w=>`<span>${esc(w)}</span>`).join('')}</div>`;
}
function macroCasebookNav(current){
 const sections=[['#macro-events','사건 분석'],['#macro-events/indicators','시장 지표']];
 const links=sections.map(([href,label])=>{
  const active=href===current?' class="active" aria-current="page"':'';
  return '<a href="'+href+'"'+active+'>'+label+'</a>';
 }).join('');
 return '<nav class="mr-mode" aria-label="Macro Casebook 보기">'+links+'</nav>';
}
function macroCasebook(filters={}){
 return window.MacroEvents.render(filters,macroCasebookNav('#macro-events'));
}
function macroIndicators(){return head('매크로 지표','Macro Casebook','금리·환율·유동성 등 시장 지표와 당시 리서치 판단을 확인합니다.')+macroCasebookNav('#macro-events/indicators')+liveMarketStamp()+`<div class="grid">${liveMarketTable('금리·환율·변동성 · 자동 갱신',['us_treasury_2y','us_treasury_10y','fx','jpykrw_reference','eurkrw_reference','cnykrw_reference','vix','vkospi','wti'])}${liveMarketTable('유동성 · 자동 갱신',['walcl','wtregen','rrpontsyd','m2sl','credit','deposit'])}${liveMarketTable('경제지표 · 자동 갱신',['cpiaucsl','unrate','kr_inflation_annual','kr_gdp_growth_annual'])}</div><div class="section-label"><h2>리서치 판단과 당시 수치 · ${esc(ledger.macro?.asOf||'')}</h2></div><p class="snapshot-note">아래 수치와 해석은 작성 당시 기록입니다. 자동 수집 범위 밖의 수출·GDP·정책 이벤트 등은 새 리서치가 필요합니다.</p><div class="grid">${data.macro.map(g=>`<section class="card table-card"><h3 class="table-title">${g.group}</h3><table><thead><tr><th>지표</th><th>작성 당시</th><th>당시 비교</th><th>해석</th></tr></thead><tbody>${g.rows.map(r=>`<tr>${r.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`).join('')}</div>`}
function koreaQuote(m,text){
 const moved=[m.change,m.changePct].filter(Boolean).join(' ');
 const state=['failed','stale'].includes(m.collectionState)?'갱신 지연':'';
 const meta=[m.label,m.observationDate,m.unit,m.source,moved&&`이전 대비 ${moved}`,m.previousAsOf&&`이전 관측 ${m.previousAsOf}`,state].filter(Boolean).join(' · ');
 const content=esc(text)+(state?'<span class="kr-lag" aria-hidden="true"> •</span>':'');
 if(!m.sourceUrl)return `<span title="${esc(meta)}">${content}</span>`;
 return `<a href="${esc(m.sourceUrl)}" title="${esc(meta)}" aria-label="${esc(text+' · '+meta)}" target="_blank" rel="noreferrer">${content}</a>`;
}
function koreaDirection(value){
 const number=metricNumber(value);
 return number<0?'down':number>0?'up':'';
}
function koreaMarketMetrics(live){
 const specs=[['kospi200','KOSPI 200','p'],['vkospi','VKOSPI','p'],['disparity','20일 이격도',''],['credit','신용융자잔고','조원'],['deposit','투자자예탁금','조원'],['fx','USD/KRW','원']];
 const rows=specs.filter(([id])=>live[id]).map(([id,label,unit])=>{
  const m=live[id],paired=id==='disparity'?m.current?.replace(/KOSPI\s+|KOSDAQ\s+/g,''):'';
  const moved=id==='disparity'?m.change?.replace(/KOSPI\s+|KOSDAQ\s+/g,''):m.changePct||m.change;
  const detail=[m.label,m.current,m.unit].filter(Boolean).join(' · ');
  return `<tr><th scope="row">${label}</th><td title="${esc(detail)}"><strong>${esc(paired||m.current||'—')}</strong>${unit&&m.current?` <small>${unit}</small>`:''}</td><td title="${esc(m.change||'')}" class="kr-change ${koreaDirection(moved)}">${esc(moved||'—')}</td><td>${koreaQuote(m,m.observationDate?.slice(5)||'—')}</td></tr>`;
 });
 return rows.length?`<section class="kr-panel"><header><h2>지수·변동성·유동성</h2></header><table class="kr-table kr-metric-table"><thead><tr><th scope="col">지표</th><th scope="col">최근값</th><th scope="col">변화</th><th scope="col">관측일</th></tr></thead><tbody>${rows.join('')}</tbody></table></section>`:'';
}
function koreaNetFlows(live){
 const actors=[['외국인','foreign','kosdaq_foreign_net'],['기관','kospi_institution_net','kosdaq_institution_net'],['개인','kospi_individual_net','kosdaq_individual_net']];
 const entries=actors.flatMap(([,kospi,kosdaq])=>[live[kospi],live[kosdaq]]).filter(Boolean);
 if(!entries.length)return '';
 const asOf=entries[0].observationDate;
 const commonDate=asOf&&entries.every(m=>m.observationDate===asOf);
 const cell=id=>{
  const m=live[id];
  return m?.current?`<td class="kr-change ${koreaDirection(m.current)}">${koreaQuote(m,m.current)}${!commonDate&&m.observationDate?` <small>${esc(m.observationDate.slice(5))}</small>`:''}</td>`:'<td>—</td>';
 };
 return `<section class="kr-net"><header><h2>투자자별 순매수</h2><span>억원${commonDate?' · '+esc(asOf):''}</span></header><table class="kr-table kr-net-table"><thead><tr><th scope="col">주체</th><th scope="col">KOSPI</th><th scope="col">KOSDAQ</th></tr></thead><tbody>${actors.map(([label,kospi,kosdaq])=>`<tr><th scope="row">${label}</th>${cell(kospi)}${cell(kosdaq)}</tr>`).join('')}</tbody></table></section>`;
}
function korea(){
 const k=data.korea,live=ledger.marketLive?.cards||{};
 if(!k)return '<h1>Korea Market</h1>';
 const indices=k.indices.map(x=>{
  const m=live[x.label.toLowerCase()];
  return `<div class="kr-index"><h2>${esc(x.label)}</h2><div><strong>${esc(m?.current||x.value)}</strong>${m?.changePct?`<span class="kr-change ${koreaDirection(m.changePct)}">${esc(m.changePct)}</span>`:''}</div>${m?.observationDate?`<span class="kr-index-date">${koreaQuote(m,m.observationDate)}</span>`:!m?`<span class="kr-index-date">${esc(x.sub)}</span>`:''}</div>`;
 }).join('');
 const date=`<time datetime="${esc(k.asOf)}">${esc(k.asOf)}</time>`;
 const brief=(title,rows,asOf='')=>rows.length?`<section class="kr-brief"><header><h3>${title}</h3>${asOf}</header><dl>${rows.map(([label,focus,detail])=>`<div><dt>${esc(label)}</dt><dd>${focus?`<strong>${esc(focus)}</strong>${detail?' · ':''}`:''}${esc(detail)}</dd></div>`).join('')}</dl></section>`:'';
 const flows=brief('당시 수급 해석',k.flows.map(x=>[x.actor,x.focus,x.reading]),date);
 const sectors=brief('섹터 판단',k.sectors.map(x=>[x.name,x.state,x.detail]));
 const net=koreaNetFlows(live);
 const narrative=k.narrative?.split(/(?:<br\s*\/?>\s*){2,}/i).map(p=>`<p>${p}</p>`).join('');
 return `<div class="korea-page"><h1>Korea Market</h1><div class="kr-index-grid">${indices}</div>
 <div class="kr-data-grid">${koreaMarketMetrics(live)}${net||flows?`<div class="kr-panel kr-flow-panel">${net}${flows}</div>`:''}</div>
 <div class="kr-panel kr-close"><header><h2>국내시장 마감 해석</h2>${date}</header><div class="kr-close-grid">${narrative?`<div class="kr-close-copy">${narrative}</div>`:''}${sectors}</div></div>
 ${window.MarketHeatmap.koreaSummary()}</div>`;
}

function ideaStatus(x){if(x.status==='종료'){const styles={'확인':['green','●'],'조건부 확인':['yellow','◐'],'오류 / 기각':['red','×']};const [tone,icon]=styles[x.outcome]||['yellow','●'];return `<span class="status-chip ${tone}">${icon} 종료 · ${esc(x.outcome||'결과 미등록')}</span>`}return `<span class="status-chip yellow">● 검증 중</span>`}
function ideaAdoption(x){return `<span class="adoption-chip">본문 반영 여부 · ${esc(x.adoption||'관찰 유지')}</span>`}
function ideaDirection(x){return `<span class="direction-chip ${x.direction==='강화'?'up':x.direction==='약화'?'down':x.direction==='구조 수정'?'revised':''}">${esc(x.direction||'유지')}</span>`}
function ideaTags(x){return `<span class="idea-category">${esc(x.primaryCategory||'미분류')}</span>${x.industryTheme?`<span class="idea-theme">${esc(x.industryTheme)}</span>`:''}`}
const ideaSortKey=x=>String(x.updatedAt||x.updated||x.date||''),ideaDisplayDate=x=>ideaSortKey(x).slice(0,10);
function sortIdeas(items){return items.slice().sort((a,b)=>ideaSortKey(b).localeCompare(ideaSortKey(a))||String(b.date||'').localeCompare(String(a.date||'')))}
const confidenceScore=x=>Number.isFinite(Number(x.confidenceScore))?Number(x.confidenceScore):null;
function confidenceDelta(x){const current=confidenceScore(x),previous=Number.isFinite(Number(x.previousConfidenceScore))?Number(x.previousConfidenceScore):null;if(current===null||previous===null||current===previous)return '';const delta=current-previous;return `<small class="confidence-delta ${delta>0?'up':'down'}">이전 ${previous} · ${delta>0?'+':''}${delta}</small>`}
function confidencePanel(x){const score=confidenceScore(x);return `<aside class="confidence-panel"><div><span>AI CONFIDENCE SCORE</span><strong>${score===null?'—':score}<small> / 100</small></strong>${confidenceDelta(x)}</div><p>${esc(x.confidenceRationale||'데이터·논리·반례를 종합한 현재 연구 판단입니다.')}</p><small>예측확률이 아닌 AI 연구 판단 점수</small></aside>`}
function ideaList(items){return `<div class="idea-index">${sortIdeas(items).map(x=>`<button class="idea-index-row" data-idea="${esc(x.id)}"><span class="idea-status-group">${ideaStatus(x)}${ideaDirection(x)}</span><span class="idea-index-copy"><span class="idea-taxonomy">${ideaTags(x)}</span><b>${esc(x.title)}</b><small>${esc(currentView(x))}</small></span><span class="idea-confidence">AI Confidence <b>${confidenceScore(x)===null?'—':confidenceScore(x)} / 100</b>${confidenceDelta(x)}<small>${esc(ideaDisplayDate(x))}</small></span><i>노트 보기 →</i></button>`).join('')}</div>`}
function ideas(filter='all'){let items=data.ideas;if(filter.startsWith('status:'))items=items.filter(x=>x.status===filter.slice(7));if(filter.startsWith('category:'))items=items.filter(x=>x.primaryCategory===filter.slice(9));const filters=[['all','전체'],['status:검증 중','검증 중'],['status:종료','종료'],['category:Macro','Macro'],['category:Quant / Market Structure','Quant / Market Structure'],['category:Industry','Industry'],['category:Strategy','Strategy']];return head('HYPOTHESIS RESEARCH','Idea Lab','특정 질문을 현재 정보로 검증하고, 근거가 충분해지면 확인·조건부 확인·오류로 종료합니다.',`${data.ideas.filter(x=>x.status==='검증 중').length} ACTIVE · ${data.ideas.filter(x=>x.status==='종료').length} CLOSED`)+`<div class="filter-bar">${filters.map(([value,label])=>`<button class="filter-button ${value===filter?'active':''}" data-filter="${esc(value)}">${esc(label)}</button>`).join('')}</div>${items.length?ideaList(items):'<div class="empty">해당 조건의 아이디어가 없습니다.</div>'}`}
const paragraphs=a=>(a||[]).map(p=>`<p>${esc(p)}</p>`).join(''),bullets=a=>`<ul>${(a||[]).map(v=>`<li>${esc(v)}</li>`).join('')}</ul>`;
function currentView(x){return x.currentView||((x.currentThesis||[]).at(-1))||x.originalHypothesis}
function thesisRevision(x){if(x.direction!=='구조 수정'||!(x.whatChanged||[]).length)return '';return `<aside class="thesis-revision"><span>THESIS REVISION · ${esc(ideaDisplayDate(x))}</span><p>${esc(x.whatChanged.at(-1))}</p></aside>`}
function sectionLabel(number,label){return `<div class="research-section-label"><b>${number}</b>${label}</div>`}
function problemStatement(x){const thesis=x.currentThesis||[],context=thesis.length>2?thesis.slice(0,2):thesis;return `<section class="research-note-section problem-section">${sectionLabel('01','문제 제기')}<h2>왜 이 질문을 검증하는가</h2><div class="research-prose">${paragraphs(context)}</div></section>`}
function hypothesisBox(x){const main=x.sourceAnalysis?.mainHypothesis||x.originalHypothesis;return `<section class="research-note-section hypothesis-section">${sectionLabel('02','핵심 가설')}<h2>검증하고 있는 주장</h2><div class="hypothesis-box"><blockquote>${esc(main)}</blockquote><div><span>현재 판단</span><p>${esc(currentView(x))}</p></div>${x.sourceAnalysis?.mainHypothesis?`<details class="original-hypothesis"><summary>최초 등록 문장</summary><p>${esc(x.originalHypothesis)}</p></details>`:''}</div></section>`}
function mechanismMap(x){if(!(x.coreMechanism||[]).length)return '';return `<section class="research-note-section mechanism-section">${sectionLabel('03','메커니즘')}<h2>이 가설은 어떻게 작동하는가</h2><div class="mechanism-map">${x.coreMechanism.map((v,i)=>`<article><span>${String(i+1).padStart(2,'0')}</span><p>${esc(v)}</p></article>`).join('')}</div></section>`}
function signalBoard(x){const board=x.signalBoard;if(!board?.rows?.length)return '';return `<div class="signal-board"><h3>현재 신호판 <small>${esc(board.asOf||ideaDisplayDate(x))}</small></h3><div class="signal-table-wrap"><table class="signal-table"><thead><tr><th>관찰축</th><th>판정 기준</th><th>최근값</th><th>상태</th><th>의미</th></tr></thead><tbody>${board.rows.map(r=>`<tr><td>${esc(r.axis)}</td><td>${esc(r.threshold)}</td><td>${esc(r.latest)}</td><td><span class="signal-state ${r.state==='통과'?'passed':['잠정 통과','대기','미확인'].includes(r.state)?'pending':'failed'}">${esc(r.state)}</span></td><td>${esc(r.reading)}</td></tr>`).join('')}</tbody></table></div></div>`}
function currentEvidence(x){const evidence=x.supportingEvidence||[];return `<section class="research-note-section evidence-section">${sectionLabel('04','현재 근거')}<h2>무엇이 관찰됐는가</h2>${signalBoard(x)}${evidence.length?`<div class="evidence-notes"><ol>${evidence.map(v=>`<li>${esc(v)}</li>`).join('')}</ol></div>`:'<p class="muted-copy">등록된 핵심 관찰이 없습니다.</p>'}</section>`}
function narrativeBody(x){const thesis=x.currentThesis||[],interpretation=thesis.length>2?thesis.slice(2):thesis;return `<section class="research-note-section narrative-section">${sectionLabel('05','현재 해석')}<h2>현재 데이터가 의미하는 것</h2><div class="research-prose">${paragraphs(interpretation)}</div></section>`}
function counterCase(x){const counter=x.counterEvidence||[],unresolved=x.unresolved||[];return `<section class="research-note-section counter-section">${sectionLabel('06','반례와 한계')}<h2>이 연구는 어디에서 틀릴 수 있는가</h2>${counter.length?`<p class="counter-lead">현재 판단을 가장 직접적으로 흔드는 반례는 다음과 같다. ${esc(counter[0])} 아래 경쟁 설명과 데이터 한계가 해소되지 않으면 현재 결론의 확신도를 높일 수 없다.</p>`:''}<div class="counter-grid"><div><h3>경쟁 설명과 핵심 반례</h3>${bullets(counter)}</div><div><h3>아직 풀리지 않은 문제</h3>${bullets(unresolved)}</div></div></section>`}
function decisionThreshold(x){const d=x.decisionThreshold||{};const cards=[['확인',d.confirm,'가설 확인'],['조건부 확인',d.conditional,'적용 범위를 제한해 조건부 확인'],['오류 / 기각',d.reject,'핵심 가설 기각']];return `<div class="decision-threshold">${cards.map(([label,condition,judgement])=>`<section><span>${label}</span><p>${esc(condition||'미등록')}</p><strong>→ ${judgement}</strong></section>`).join('')}</div>`}
function scoreChangeText(change){if(!change)return '';if(typeof change==='string')return change;const from=Number.isFinite(Number(change.from))?Number(change.from):null,to=Number.isFinite(Number(change.to))?Number(change.to):null;if(from===null||to===null)return '';return `${from} → ${to}${change.reason?` · ${change.reason}`:''}`}
function researchLog(x){return `<div class="research-log timeline">${(x.researchLog||[]).slice().map(log=>`<article><div class="research-log-head"><time>${esc(log.date)}</time><span class="log-impact ${log.direction==='강화'?'up':log.direction==='약화'?'down':log.direction==='구조 수정'?'revised':''}">${esc(log.direction||'등록')}</span></div><p>${esc(log.information)}</p>${scoreChangeText(log.scoreChange)?`<div class="score-change">AI Confidence Score ${esc(scoreChangeText(log.scoreChange))}</div>`:''}<dl><div><dt>가설 영향</dt><dd>${esc(log.impact||'미등록')}</dd></div><div><dt>판단 수정</dt><dd>${esc(log.thesisRevision||'변경 없음')}</dd></div><div><dt>출처</dt><dd>${esc(log.source||'미등록')}</dd></div></dl></article>`).join('')}</div>`}
function finalView(x){const f=x.finalView;if(!f)return '<div class="final-view-missing">종료 결과의 학습 기록이 아직 등록되지 않았습니다.</div>';return `<div class="final-view"><h3>${esc(f.conclusion||'')}</h3>${ideaStatus(x)}${paragraphs(f.summary||[])}<dl>${[['최초 가설',f.originalHypothesis],['종료 결과',f.outcome],['최종 AI Confidence',Number.isFinite(Number(f.finalConfidenceScore))?`${f.finalConfidenceScore} / 100`:'미등록'],['결정적 근거',f.decidingEvidence],['핵심 반례',f.keyCounter],['맞았던 점',f.correct],['틀리거나 단순화한 점',f.incorrect],['적용 범위',f.applicationRange],['남은 한계',f.remainingLimitations],['새로 습득한 지식',f.learning],['후속 질문',f.nextQuestion],['종료일',f.closedAt]].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v||'없음')}</dd></div>`).join('')}</dl></div>`}
function ideaDetail(id){const x=data.ideas.find(v=>v.id===id);if(!x)return '<div class="empty">아이디어를 찾을 수 없습니다.</div>';const final=x.status==='종료'?`<section class="research-note-section final-section">${sectionLabel('10','Final View')}<h2>이 연구가 남긴 결론</h2>${finalView(x)}</section>`:'';return `<button class="text-link back-link" data-jump="ideas">← Idea Lab</button><article class="research-note"><header class="research-note-header"><div class="paper-series">IDEA LAB · RESEARCH NOTE</div><h1>${esc(x.title)}</h1><div class="idea-taxonomy">${ideaTags(x)}</div><div class="idea-meta">${ideaStatus(x)}${ideaDirection(x)}<span>최초 등록 ${esc(x.date)}</span><span>최근 판단 변경 ${esc(ideaDisplayDate(x))}</span>${x.lastReviewed?`<span>최근 검토 ${esc(x.lastReviewed)}</span>`:''}</div>${confidencePanel(x)}</header>${problemStatement(x)}${hypothesisBox(x)}${thesisRevision(x)}${mechanismMap(x)}${currentEvidence(x)}${narrativeBody(x)}${counterCase(x)}<section class="research-note-section implication-section">${sectionLabel('07','시장·투자 의미')}<h2>이 판단을 어디에 사용할 수 있는가</h2><div class="research-prose">${paragraphs(x.implication)}</div></section><section class="research-note-section decision-section">${sectionLabel('08','종료 조건')}<h2>어떤 결과에서 판단을 끝내는가</h2>${decisionThreshold(x)}<div class="next-validation"><h3>다음 검증 순서</h3>${bullets(x.nextValidation)}</div></section><section class="research-note-section history-section">${sectionLabel('09','업데이트 기록')}<div class="history-heading"><h2>판단은 어떻게 변해왔는가</h2><small>${(x.researchLog||[]).length}개의 Material Change</small></div>${researchLog(x)}</section>${final}</article>`}
function portfolio(){return head('DECISION JOURNAL','Portfolio / Decision Log','포지션 변경 당시의 데이터와 논리를 기록해 결과론적 해석을 막습니다.')+`<div class="empty"><strong>아직 기록된 투자 결정이 없습니다</strong>포지션 확대·축소 또는 현금 비중 변경이 발생하면 당시 근거와 위험요인을 기록합니다.</div>`}
const categoryClass=x=>({'물가':'inflation','고용':'labor','경기':'growth','생산성':'productivity','중앙은행':'central-bank','국채·유동성':'liquidity','한국':'korea-event','중국':'china','시장구조':'market-structure','기업실적':'earnings','산업이벤트':'industry'}[x]||'other');
const stars=n=>'★'.repeat(n);
function calendarEventButton(e){return `<button class="calendar-event ${categoryClass(e.category)}" data-event="${esc(e.id)}"><span>${esc(e.category)}</span><b>${esc(e.title)}</b><i>${stars(e.importance)}</i></button>`}
function calendarDialog(){return `<dialog class="event-dialog" id="eventDialog" aria-label="일정 상세"><button class="dialog-close" data-dialog-close aria-label="닫기">×</button><div id="eventDetail"></div></dialog>`}
function eventDetail(id){const e=data.scheduledEvents.find(v=>v.id===id);if(!e)return '';return `<div class="event-detail-head"><span class="event-category ${categoryClass(e.category)}">${esc(e.category)}</span><span class="event-status">${esc(e.status)}</span><h2>${esc(e.title)}</h2><div>${esc(e.date)} · ${esc(e.kst)} · ${esc(e.dateBasis||"KST")} · ${esc(e.country)} · <b>${stars(e.importance)}</b></div></div><div class="event-numbers"><div><span>이전</span><b>${esc(e.previous)}</b></div><div><span>컨센서스</span><b>${esc(e.consensus)}</b></div><div><span>실제</span><b>${esc(e.actual)}</b></div><div><span>예상 대비</span><b>${esc(e.surprise)}</b></div></div>${e.scheduleNote?`<p class="snapshot-note">${esc(e.scheduleNote)}</p>`:""}<section><h3>왜 지금 중요한가</h3><p>${esc(e.why)}</p></section><section><h3>시장 전달경로</h3><p class="event-path">${esc(e.path)}</p></section><section><h3>세부 체크포인트</h3>${bullets(e.checkpoints)}</section><section><h3>발표 후 시장반응</h3><p>${esc(e.reaction)}</p></section><div class="event-links"><a href="${e.sourceUrl}" target="_blank" rel="noreferrer">${esc(e.source)} ↗</a><span>한국 Daily 귀속: ${esc(e.linkedDaily)}</span></div>`}
let cardNewsPage=0;
let cardNewsDate=null;
let cardNewsKind='daily';
let cardNewsExporting=false;
function cardNewsArchive(){return cardNewsKind==='weekly'?ledger.weeklyCardNews:data.cardNews;}
function cardNewsDates(){return Object.keys(cardNewsArchive()?.editions||{}).sort().reverse();}
function selectedCardNews(){const archive=cardNewsArchive();return archive?.editions?.[cardNewsDate]||(cardNewsKind==='daily'?archive:null);}
function cardNews(){
 const dates=cardNewsDates();
 const isWeekly=cardNewsKind==='weekly',unit=isWeekly?'주차':'날짜';
 const tabs=`<div class="cn-kind-tabs" role="group" aria-label="카드뉴스 종류"><button data-cn-kind="daily" aria-pressed="${!isWeekly}">Daily</button><button data-cn-kind="weekly" aria-pressed="${isWeekly}">Weekly</button></div>`;
 if(!dates.includes(cardNewsDate))cardNewsDate=dates[0]||cardNewsArchive()?.dailyDate;
 const news=selectedCardNews();
 if(!news?.cards?.length)return head('VISUAL RESEARCH','Card News','시장데이터 업데이트를 실행하면 작성된 보고서를 카드로 정리합니다.')+tabs+`<div class="empty">아직 생성된 ${isWeekly?'Weekly':'Daily'} 카드가 없습니다.</div>`;
 cardNewsPage=Math.min(cardNewsPage,news.cards.length-1);
 const card=news.cards[cardNewsPage],number=String(cardNewsPage+1).padStart(2,'0'),total=String(news.cards.length).padStart(2,'0');
 const rows=(card.rows||[]).map(row=>`<div class="cn-row"><div class="cn-row-label">${esc(row.label)}</div><div class="cn-row-main"><strong>${esc(row.value)}</strong>${row.detail?`<p>${esc(row.detail)}</p>`:''}</div></div>`).join('');
 const source=card.source==='Weekly Report'?`data-week="${esc(card.sourceWeek)}"`:card.source==='Daily Research'?`data-log="${esc(card.sourceDate)}"`:'data-jump="korea"';
 return head('VISUAL RESEARCH','Card News','한 장씩 핵심과 근거를 읽을 수 있도록 정리했습니다.')+tabs+
  `<div class="cn-date-bar"><label for="cn-date">${unit}별 카드</label><select id="cn-date" aria-label="카드뉴스 ${unit} 선택">${(dates.length?dates:[news.dailyDate]).map((date,i)=>`<option value="${esc(date)}" ${date===cardNewsDate?'selected':''}>${esc(date)}${i===0?' · 최신':''}</option>`).join('')}</select><div class="cn-date-actions"><button data-cn-date-step="1" ${dates.indexOf(cardNewsDate)>=dates.length-1?'disabled':''}>← 이전 ${unit}</button><button data-cn-date-step="-1" ${dates.indexOf(cardNewsDate)<=0?'disabled':''}>다음 ${unit} →</button></div></div>`+
  `<div class="cn-status"><span>${isWeekly?`Weekly ${esc(news.week)} · ${esc(news.period)}`:`Daily ${esc(news.dailyDate)}${news.koreaDate?` · Korea Market ${esc(news.koreaDate)}`:' · Daily 보관본'}`}</span><span>${esc(news.note)}</span></div>`+
  `<div class="cn-reader"><nav class="cn-chapters" aria-label="카드 목차"><div class="cn-chapters-head"><span>선택한 ${unit}의 카드 <b>${total}장</b></span><small>좌우로 밀어 모든 카드 보기</small></div><div class="cn-chapter-strip"><button class="cn-chapter-arrow" data-cn-step="-1" aria-label="이전 카드" ${cardNewsPage===0?'disabled':''}>‹</button><div class="cn-chapter-track">${news.cards.map((item,i)=>`<button data-cn-page="${i}" ${i===cardNewsPage?'aria-current="page"':''}><span>${String(i+1).padStart(2,'0')}</span><b>${esc(item.title)}</b></button>`).join('')}</div><button class="cn-chapter-arrow" data-cn-step="1" aria-label="다음 카드" ${cardNewsPage===news.cards.length-1?'disabled':''}>›</button></div></nav>`+
  `<div class="cn-stage"><div class="cn-export"><span class="cn-export-status" role="status" aria-live="polite"></span><button type="button" data-cn-download data-cn-count="${news.cards.length}" ${cardNewsExporting?'disabled':''} aria-label="선택한 ${unit} 카드 전체 ZIP 다운로드">${cardNewsExporting?'이미지 생성 중…':`전체 이미지 다운로드 (${news.cards.length}장) ↓`}</button></div><article class="cn-card cn-kind-${esc(card.kind)}" aria-label="${number} / ${total}"><div class="cn-top"><span class="cn-mark">${esc(card.eyebrow)}</span><span>${number} / ${total}</span></div><h2>${esc(card.title)}</h2>${card.summary?`<section class="cn-summary"><span>핵심</span><p>${esc(card.summary)}</p></section>`:''}${rows?`<div class="cn-evidence"><div class="cn-evidence-head"><span>항목</span><span>내용</span></div>${rows}</div>`:''}<div class="cn-foot"><span>${esc(card.source)} · ${esc(card.sourceDate)}</span><button ${source}>원문 보기 ↗</button></div></article>`+
  `<div class="cn-controls"><button data-cn-page="${cardNewsPage-1}" ${cardNewsPage===0?'disabled':''}>← 이전 장</button><span>${number} / ${total}</span><button data-cn-page="${cardNewsPage+1}" ${cardNewsPage===news.cards.length-1?'disabled':''}>다음 장 →</button></div></div></div>`;
}
const renders={quant:()=>window.MarketQuant.render(),heatmap:()=>'<div class="market-heatmap">'+window.MarketHeatmap.render()+'</div>',dashboard,daily,weekly,'macro-events':macroCasebook,'macro-trader':()=>macroTraderArchive(),korea,ideas,portfolio,cardnews:cardNews};
function selectNav(view){
 const selected=view==='macro-reports'?'macro-events':view;
 nav.forEach(item=>{
  const active=item.dataset.view===selected;
  item.classList.toggle('active',active);
  if(active)item.setAttribute('aria-current','page');
  else item.removeAttribute('aria-current');
 });
}
function show(view,push=true,render=renders[view]){selectNav(view);content.innerHTML=render();content.dataset.view=view;bind();window.scrollTo(0,0);if(push)location.hash=view}

function setCardNewsPage(page){
 if(!Number.isInteger(page)||page<0||page>=selectedCardNews().cards.length)return;
 cardNewsPage=page;content.innerHTML=cardNews();bind();content.querySelector('.cn-reader')?.scrollIntoView({block:'start'});
}
function bindCardNews(){
 content.querySelectorAll('[data-cn-download]').forEach(button=>button.onclick=async()=>{
  const news=selectedCardNews(),status=content.querySelectorAll('.cn-export-status')[0];
  if(!news?.cards?.length||cardNewsExporting)return;
  const options={kind:cardNewsKind,key:cardNewsDate},cards=news.cards.slice();
  cardNewsExporting=true;button.disabled=true;button.textContent='이미지 생성 중…';if(status)status.textContent='';
  try{await window.CardNewsExport.downloadAll(cards,options,(done,total)=>{button.textContent=`이미지 생성 중 ${done} / ${total}`;});if(status)status.textContent=`JPG ${cards.length}장 ZIP 다운로드를 시작했습니다.`;}
  catch(error){if(status)status.textContent='저장 실패: '+(error.message||'다시 시도해 주세요.');}
  finally{cardNewsExporting=false;content.querySelectorAll('[data-cn-download]').forEach(b=>{b.disabled=false;b.textContent=`전체 이미지 다운로드 (${b.dataset.cnCount}장) ↓`;});}
 });
 content.querySelectorAll('[data-cn-kind]').forEach(b=>b.onclick=()=>{if(!['daily','weekly'].includes(b.dataset.cnKind))return;cardNewsKind=b.dataset.cnKind;cardNewsDate=null;cardNewsPage=0;content.innerHTML=cardNews();bind();});
 const select=content.querySelectorAll('#cn-date')[0];
 const changeDate=date=>{if(!cardNewsDates().includes(date))return;cardNewsDate=date;cardNewsPage=0;content.innerHTML=cardNews();bind();};
 if(select)select.onchange=()=>changeDate(select.value);
 content.querySelectorAll('[data-cn-date-step]').forEach(b=>b.onclick=()=>changeDate(cardNewsDates()[cardNewsDates().indexOf(cardNewsDate)+Number(b.dataset.cnDateStep)]));
 content.querySelectorAll('[data-cn-page]').forEach(b=>b.onclick=()=>setCardNewsPage(Number(b.dataset.cnPage)));
 content.querySelectorAll('[data-cn-step]').forEach(b=>b.onclick=()=>setCardNewsPage(cardNewsPage+Number(b.dataset.cnStep)));
 const track=content.querySelectorAll('.cn-chapter-track')[0],active=track?.querySelector('[aria-current="page"]');
 if(track&&active){const trackBox=track.getBoundingClientRect(),activeBox=active.getBoundingClientRect();track.scrollLeft+=activeBox.left-trackBox.left-(trackBox.width-activeBox.width)/2;}
 const stage=content.querySelectorAll('.cn-stage')[0];
 if(stage){let start;stage.addEventListener('touchstart',e=>{if(e.touches.length===1)start=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});stage.addEventListener('touchend',e=>{if(!start||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];start=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4)setCardNewsPage(cardNewsPage+(dx<0?1:-1))},{passive:true});}
}
function bindReader(){
 window.MacroReports?.bind(content);
 window.MacroEvents?.bind(content);
 content.querySelectorAll('.research-paper').forEach(paper=>{
  if(paper.querySelector('.reader-tools'))return;
  const sections=[...paper.querySelectorAll('.paper-section')];
  const controls=document.createElement('div');controls.className='reader-tools';
  const tocLabel=paper.classList.contains('me-paper')?'사건 분석 목차':'보고서 목차';
  controls.innerHTML=`<details class="reader-toc"><summary>${tocLabel}</summary><nav aria-label="${tocLabel}">${sections.map((section,i)=>`<button data-reader-section="${i}"><span>${esc(section.querySelector('.section-number')?.textContent||'')}</span>${esc(section.querySelector('h2')?.textContent||'')}</button>`).join('')}</nav></details><button class="reader-font" aria-label="본문 글자 크기 변경">글자 크게</button>`;
  (paper.querySelector('.paper-head')||paper.querySelector('.report-header'))?.after(controls);
  let large=false;
  try{large=localStorage.getItem('ledger-reader-large')==='true';}catch{}
  const font=controls.querySelector('.reader-font');
  const apply=()=>{paper.classList.toggle('reader-large',large);font.textContent=large?'기본 글자':'글자 크게';font.setAttribute('aria-pressed',String(large));};
  apply();
  font.onclick=()=>{large=!large;apply();try{localStorage.setItem('ledger-reader-large',String(large));}catch{}};
  controls.querySelectorAll('[data-reader-section]').forEach(button=>button.onclick=()=>{
   controls.querySelector('details').open=false;
   const target=sections[Number(button.dataset.readerSection)];
   target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({behavior:'smooth',block:'start'});
  });
  paper.querySelectorAll('.weekly-table-wrap').forEach(table=>{
   table.setAttribute('tabindex','0');table.setAttribute('role','region');
   table.setAttribute('aria-label',(table.closest('.paper-section')?.querySelector('h2')?.textContent||'보고서')+' 표 · 좌우 스크롤');
   const hint=document.createElement('p');hint.className='reader-table-hint';hint.textContent='표는 좌우로 밀어서 볼 수 있습니다 →';table.before(hint);
  });
 });
 bindCardNews();
}
function bindBriefingInfo(){
 for(const trigger of content.querySelectorAll('[data-brief-info]')){
  const group=trigger.parentElement;
  const tip=document.getElementById(trigger.dataset.briefInfo);
  let pinned=false;
  const setOpen=open=>{tip.hidden=!open;trigger.setAttribute('aria-expanded',String(open))};
  const close=()=>{pinned=false;setOpen(false)};
  group.onpointerenter=e=>{if(e.pointerType==='mouse')setOpen(true)};
  group.onpointerleave=()=>{if(!pinned&&!group.contains(document.activeElement))setOpen(false)};
  trigger.onfocus=()=>{if(trigger.matches(':focus-visible'))setOpen(true)};
  group.onfocusout=e=>{if(!group.contains(e.relatedTarget))close()};
  trigger.onclick=()=>{if(pinned)close();else{pinned=true;setOpen(true)}};
  group.onkeydown=e=>{if(e.key==='Escape'&&!tip.hidden){trigger.focus();close()}};
 }
}
function bind(){bindReader();bindMacroTraderFilters();window.MarketQuant?.bind(content);bindBriefingInfo();const heatmap=content.querySelector(".market-heatmap");if(heatmap)window.MarketHeatmap.bind(heatmap);content.querySelectorAll("[data-week]").forEach(b=>b.onclick=()=>showWeek(b.dataset.week));content.querySelectorAll("[data-hypothesis]").forEach(b=>b.onclick=e=>{e.preventDefault();document.getElementById(b.dataset.hypothesis)?.scrollIntoView({behavior:"smooth"})});content.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>show(b.dataset.jump));content.querySelectorAll('[data-log]').forEach(b=>b.onclick=()=>{content.innerHTML=dailyDetail(b.dataset.log);bind();window.scrollTo(0,0)});content.querySelectorAll('[data-idea]').forEach(b=>b.onclick=()=>{content.innerHTML=ideaDetail(b.dataset.idea);bind();window.scrollTo(0,0)});content.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{content.innerHTML=ideas(b.dataset.filter);bind()});content.querySelectorAll('[data-event]').forEach(b=>b.onclick=()=>{const dialog=document.getElementById('eventDialog'),detail=document.getElementById('eventDetail');detail.innerHTML=eventDetail(b.dataset.event);dialog.showModal()});content.querySelectorAll('[data-dialog-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())}

const viewPicker=document.getElementById('viewMode');
let viewMode='auto';try{viewMode=localStorage.getItem('market-ledger-view')||'auto';}catch{}
const applyView=mode=>{
 viewMode=['auto','mobile','pc'].includes(mode)?mode:'auto';
 document.body.dataset.viewMode=viewMode;viewPicker.value=viewMode;
 document.getElementById('sidebar').classList.remove('open');
 try{localStorage.setItem('market-ledger-view',viewMode);}catch{}
};
applyView(viewMode);viewPicker.onchange=()=>applyView(viewPicker.value);
document.getElementById('menuBackdrop').onclick=()=>document.getElementById('sidebar').classList.remove('open');
window.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('sidebar').classList.remove('open');});
nav.forEach(n=>n.onclick=()=>{show(n.dataset.view);document.getElementById('sidebar').classList.remove('open')});document.getElementById('menuButton').onclick=()=>document.getElementById('sidebar').classList.toggle('open');document.getElementById('themeButton').onclick=()=>{document.body.classList.toggle('light');localStorage.setItem('market-ledger-theme',document.body.classList.contains('light')?'light':'dark')};if(localStorage.getItem('market-ledger-theme')==='light')document.body.classList.add('light');

function showWeek(id,push=true){show('weekly',false,()=>weeklyDetail(id));content.dataset.week=id;if(push)location.hash='weekly/'+id}
function route(){
 const hash=location.hash.slice(1);
 if(hash.startsWith('daily/')){
  const date=hash.slice('daily/'.length);
  show('daily',false,data.daily.some(x=>x.date===date)?()=>dailyDetail(date):daily);
  return;
 }
 if(hash.startsWith('quant?')){
  show('quant',false,()=>window.MarketQuant.render(hash.slice('quant?'.length)));
  return;
 }
 if(hash.startsWith('macro-trader/')){
  let id;
  try{id=decodeURIComponent(hash.slice('macro-trader/'.length))}catch{id=''}
  show('macro-trader',false,()=>macroTraderDetail(id));
  return;
 }
 if(hash.startsWith('macro-trader?')){
  show('macro-trader',false,()=>macroTraderArchive(hash.slice('macro-trader?'.length)));
  return;
 }
 if(hash==='macro'||hash==='macro-events/indicators'){
  show('macro-events',false,macroIndicators);
  return;
 }
 if(hash==='macro-reports'){
  show('macro-events',false);
  return;
 }
 if(hash.startsWith('macro-events?')){
  const filters=window.MacroEvents.readFilters(hash.slice('macro-events?'.length));
  show('macro-events',false,()=>macroCasebook(filters));
  return;
 }
 if(hash.startsWith('macro-events/')){
  let id;
  try{id=decodeURIComponent(hash.slice('macro-events/'.length))}catch{id=''}
  show('macro-events',false,()=>window.MacroEvents.detail(id));
  return;
 }
 if(hash.startsWith('macro-reports/')){
  let id;
  try{id=decodeURIComponent(hash.slice('macro-reports/'.length))}catch{id=''}
  show('macro-reports',false,()=>window.MacroReports.detail(id));
  return;
 }
 if(hash.startsWith('weekly/'))showWeek(decodeURIComponent(hash.slice(7)),false);
 else show(hash in renders?hash:'dashboard',false);
}
const globalSearch=document.getElementById('globalSearch');
globalSearch.addEventListener('input',event=>{
 const q=event.target.value.trim().toLowerCase();
 if(!q){route();return}
 const match=item=>JSON.stringify(item).toLowerCase().includes(q);
 const empty='<div class="empty">일치하는 기록이 없습니다.</div>';
 const description='“'+event.target.value+'”와 관련된 기록입니다.';
 if(location.hash==='#ideas'){
  const items=data.ideas.filter(match);
  content.innerHTML=head('보관함 검색','Idea Lab',description)+(items.length?ideaList(items):empty);
  bind();
  return;
 }
 const weeklyMatch=item=>JSON.stringify(item,(key,value)=>['ideaUpdates','ideaIds','validation','comparison','migrationNote'].includes(key)?undefined:value).toLowerCase().includes(q);
 const logs=data.daily.filter(match),weeks=data.weekly.filter(weeklyMatch),mrs=data.macroReports.filter(match),mes=data.macroEvents.filter(match);
 const posts=data.macroTrader.filter(entry=>matchMacroTrader(entry,q)),ds=data.decisions.filter(match),es=data.scheduledEvents.filter(match);
 const quantRows=window.MarketQuant?.search(q)||[];
 const count=logs.length+weeks.length+mrs.length+mes.length+posts.length+ds.length+es.length+quantRows.length;
 content.innerHTML=head('SEARCH','검색 결과',description,count+' RESULTS')
  +(quantRows.length?'<h2>Quant</h2><div class="archive">'+quantRows.map(row=>'<a class="archive-row" href="'+esc(row.url)+'"><span><b>'+esc(row.title)+'</b><small>'+esc(row.summary)+'</small></span></a>').join('')+'</div>':'')
  +(mes.length?'<h2>Macro Casebook</h2>'+window.MacroEvents.rows(mes):'')
  +(posts.length?'<h2>Macro Trader</h2><div class="archive">'+macroTraderRows(posts)+'</div>':'')
  +(logs.length?'<h2>Daily</h2>'+dailyArchive(logs):'')
  +(weeks.length?'<h2>Weekly</h2>'+weeklyArchive(weeks):'')
  +(mrs.length?'<h2>이전 매크로 리포트·자료</h2>'+window.MacroReports.rows(mrs):'')
  +(ds.length?'<h2>Portfolio</h2>'+ds.map(d=>'<div class="weekly-note">'+weeklyFields(d,{date:'날짜',title:'제목',reason:'근거',action:'결정',rationale:'판단'})+'<button data-jump="portfolio">Decision Log →</button></div>').join(''):'')
  +(es.length?'<h2>일정</h2>'+es.map(calendarEventButton).join('')+calendarDialog():'')
  +(!count?empty:'');
 bind();
});
window.addEventListener('hashchange',route);
route();
})();
