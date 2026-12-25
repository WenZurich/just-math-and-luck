import{e as a,t as n,g as _,n as $}from"./index-BqCuOYqb.js";import{f as J}from"./index-BqCuOYqb.js";import{c as L}from"./earnings-zh-pFRfdWvV.js";const P="./data/earnings-digest.json";function H(e){try{return new Date(e).toLocaleString($(),{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+n("taipei")}catch{return e||"—"}}function p(e,t=2){return e==null||Number.isNaN(e)?null:Number(e).toLocaleString($(),{minimumFractionDigits:t,maximumFractionDigits:t})}function x(e,t=1){return e==null||Number.isNaN(e)?null:`${e>0?"+":""}${Number(e).toFixed(t)}%`}function d(e,t=""){return e==null||e===""?null:`<span class="er-val">${a(String(e))}${t?a(t):""}</span>`}function g(e,t,s=!1){return t?`<div class="er-metric${s?" er-metric-wide":""}">
          <div class="m-l">${a(e)}</div>
          <div class="m-v">${t}</div>
        </div>`:""}function q(e){return e==="mega_cap_earnings_next_14d"?n("earningsTagPrimary"):e==="yahoo_most_actives_earnings_next_14d"?n("earningsTagActives"):e==="recently_reported"?n("earningsTagRecent"):e==="calendar_highlight_within_45d"?n("earningsTagFallback"):e||n("earningsTagOther")}function j(e){return e==="recently_reported"?"er-badge-recent":e==="calendar_highlight_within_45d"?"er-badge-fallback":e!=null&&e.includes("most_actives")?"er-badge-hot":""}function k(e=new Date){return new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York"}).format(e)}function f(e,t){const s=/^\d{4}-\d{2}-\d{2}$/;return!s.test(e||"")||!s.test(t||"")?null:Math.round((Date.parse(`${t}T00:00:00Z`)-Date.parse(`${e}T00:00:00Z`))/864e5)}function N(e,t=k()){const s=e==null?void 0:e.nextEarningsDate,r=f(t,s);return r==null?{state:"unknown",days:null}:r<0?{state:"reported",days:-r}:r===0?F(e)?{state:"reported",days:0}:{state:"today",days:0}:{state:"upcoming",days:r}}function F(e){const t=e==null?void 0:e.lastReport;if(!t||t.epsActual==null||!Number.isFinite(Number(t.epsActual)))return!1;const s=f(t.quarter,e.nextEarningsDate);return s!=null&&s>=0&&s<=75}function I(e,t=_()){if(t==="zh-Hant"){const s=L(e==null?void 0:e.ticker);if(s)return{text:s,zh:!0}}return{text:(e==null?void 0:e.whatItDoes)||"",zh:!1}}function M(e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e||"");if(!t)return e||"";let s="";try{s=new Date(`${e}T12:00:00Z`).toLocaleDateString($(),{weekday:"short",timeZone:"UTC"})}catch{}return`${Number(t[2])}/${Number(t[3])}${s?`（${s}）`:""}`}function z(e,t=k()){const s=new Set,r=new Map,c=[];for(const i of e){if(!(i!=null&&i.ticker)||s.has(i.ticker))continue;s.add(i.ticker);const l=N(i,t);if(l.state==="reported")c.push(i);else if(l.state==="today"||l.state==="upcoming"){const u=i.nextEarningsDate;r.has(u)||r.set(u,{date:u,today:l.state==="today",days:l.days,rows:[]}),r.get(u).rows.push(i)}}const o=[...r.values()].sort((i,l)=>i.date<l.date?-1:i.date>l.date?1:0);return c.sort((i,l)=>i.nextEarningsDate<l.nextEarningsDate?1:-1),{groups:o,reported:c}}function A(e){return`er-c-${String(e).replace(/[^A-Za-z0-9-]/g,"")}`}function D(e){return`<button type="button" class="er-chip" data-er-jump="${a(A(e.ticker))}">${a(e.ticker)}</button>`}function B(e){const{groups:t,reported:s}=z(e);if(!t.length&&!s.length)return"";const r=t.map(c=>`<li class="er-sched-row${c.today?" is-today":""}">
        <span class="er-sched-date">${a(M(c.date))}${c.today?`<em>${a(n("earningsToday"))}</em>`:`<em>${a(n("earningsInDays",{n:c.days}))}</em>`}${c.rows.every(o=>o.nextEarningsDateIsEstimate)?`<em>${a(n("earningsEstimate"))}</em>`:""}</span>
        <span class="er-sched-chips">${c.rows.map(D).join("")}</span>
      </li>`);return s.length&&r.unshift(`<li class="er-sched-row is-done">
        <span class="er-sched-date">${a(n("earningsSchedDone"))}</span>
        <span class="er-sched-chips">${s.map(D).join("")}</span>
      </li>`),`<nav class="er-sched" aria-label="${a(n("earningsSchedTitle"))}">
      <h3 class="er-sched-title">${a(n("earningsSchedTitle"))}</h3>
      <p class="er-sched-lead">${a(n("earningsSchedLead"))}</p>
      <ul class="er-sched-list">${r.join("")}</ul>
    </nav>`}function Y(e,t){const s=[],r=e.lastReport||{};if(t.state==="reported"){const c=f(r.quarter,e.nextEarningsDate);if(!(c!=null&&c>=0&&c<=100))return n("earningsReportedPending",{date:e.nextEarningsDate});if(s.push(n("earningsReportedHead",{date:e.nextEarningsDate,q:r.quarter})),r.epsActual!=null){let i=n("earningsReportedEps",{a:p(r.epsActual,2)});if(r.epsEstimate!=null&&r.epsSurprisePct!=null&&Number.isFinite(r.epsSurprisePct)){const l=r.epsSurprisePct>0?"earningsBeat":r.epsSurprisePct<0?"earningsMiss":"earningsInline";i+=n(l,{e:p(r.epsEstimate,2),p:Math.abs(r.epsSurprisePct).toFixed(1)}),r.epsGaap!=null&&Math.abs(Number(r.epsGaap)-Number(r.epsActual))>=.005&&(i+=n("earningsGaapNote",{g:p(r.epsGaap,2)}))}else r.epsBasis==="gaap-estimate-dropped"&&(i+=n("earningsNoSameBasis"));s.push(i)}return s.push(n("earningsNextUnknown")),s.join("")}return t.state==="upcoming"||t.state==="today"?"":e.whatToWatch||""}function T(e,{hot:t=!1}={}){var v,b,E;if(!e)return"";const s=N(e),r=s.state==="reported",c=e.nextEarningsDate==null?null:r?n("earningsReportedOn",{date:e.nextEarningsDate}):`${e.nextEarningsDate}${e.nextEarningsDateIsEstimate?` (${n("earningsEstimate")})`:""}`,o=s.state==="today"?n("earningsToday"):s.state==="upcoming"?n("earningsInDays",{n:s.days}):"",i=c?`${d(c)}${o?`<span class="er-sub">${a(o)}</span>`:""}`:null,l=Y(e,s),u=I(e),m=!r&&e.consensusEpsNext!=null&&Number.isFinite(Number(e.consensusEpsNext))?p(e.consensusEpsNext,2):null,h=((v=e.lastReport)==null?void 0:v.epsActual)!=null?n("earningsEpsPrevActualNoQ",{a:p(e.lastReport.epsActual,2),q:e.lastReport.quarter||""}):"",y=m?`${d(m)}${h?`<span class="er-sub er-sub-muted"${(b=e.lastReport)!=null&&b.quarter?` title="${a(n("earningsEpsPrevActual",{a:p(e.lastReport.epsActual,2),q:e.lastReport.quarter}))}"`:""}>${a(h)}</span>`:""}`:null,S=((E=e.lastReport)==null?void 0:E.epsActual)!=null?`${p(e.lastReport.epsActual,2)}${e.lastReport.quarter?` · ${e.lastReport.quarter}`:""}`:null,R=r?`<span class="er-badge er-badge-recent">${a(n("earningsTagRecent"))}</span>`:t?`<span class="er-badge ${j(e.selectionTag)}">${a(q(e.selectionTag))}</span>`:`<span class="er-badge">${a(n("earningsMag7Badge"))}</span>`;return`
    <article class="er-card${r?" er-card-reported":""}" id="${a(A(e.ticker))}" tabindex="-1" data-ticker="${a(e.ticker)}">
      <div class="er-card-head">
        <div>
          <div class="er-ticker">${a(e.ticker)}</div>
          <div class="er-name">${a(e.name||"")}</div>
        </div>
        ${R}
      </div>
      <div>
        <div class="er-label">${a(n("earningsWhatItDoes"))}</div>
        <p class="er-does${u.zh?" er-does-zh":""}"${!u.zh&&u.text?` title="${a(u.text)}"`:""}${u.zh?"":' lang="en"'}>${u.text?a(u.text):""}</p>
      </div>
      <div class="er-metrics">
        ${g(r?n("earningsLatestDate"):n("earningsNextDate"),i,!0)}
        ${y?g(n("earningsEpsEst"),y,!0):g(n("earningsLastEps"),d(S),!0)}
        ${g(n("earningsRevYoy"),d(x(e.revenueYoYPct)))}
        ${g(n("earningsEpsYoy"),d(x(e.epsYoYPct)))}
        ${g(n("earningsPe"),d(p(e.pe,1)))}
        ${g(n("earningsForwardPe"),d(p(e.forwardPe,1)))}
      </div>
      ${l?`<div>
        <div class="er-label">${a(r?n("earningsResultTitle"):n("earningsWhatToWatch"))}</div>
        <p class="er-watch">${a(l)}</p>
      </div>`:""}
      ${e.blocker?`<p class="er-miss">${a(n("earningsPartialBlocker"))}: ${a(e.blocker)}</p>`:""}
    </article>`}function Z(e,t){const s=Array.isArray(t==null?void 0:t.mag7)?t.mag7:[],r=Array.isArray(t==null?void 0:t.watchlistHot)?t.watchlistHot:[];e.innerHTML=`
    <p class="er-meta">${a(n("dataAsOf"))} ${a(H(t==null?void 0:t.asOf))} · ${a(n("earningsUsFocus"))}</p>
    <p class="er-stub" role="note">${a(n("earningsTwStub"))}</p>
    ${B([...s,...r])}
    <div class="er-rule"><strong>${a(n("earningsSelectionTitle"))}</strong> ${a(n("earningsSelectionFallback"))}</div>
        <div class="er-panels">
      <section class="er-panel" aria-label="${a(n("earningsMag7Title"))}">
        <h3 class="er-panel-title">${a(n("earningsMag7Title"))}</h3>
        <p class="er-panel-lead">${a(n("earningsMag7Lead"))}</p>
        <div class="er-cards">
          ${s.length?s.map(c=>T(c,{hot:!1})).join(""):`<p class="er-empty">${a(n("earningsEmpty"))}</p>`}
        </div>
      </section>
      <section class="er-panel" aria-label="${a(n("earningsHotTitle"))}">
        <h3 class="er-panel-title">${a(n("earningsHotTitle"))}</h3>
        <p class="er-panel-lead">${a(n("earningsHotLead"))}</p>
        <div class="er-cards">
          ${r.length?r.map(c=>T(c,{hot:!0})).join(""):`<p class="er-empty">${a(n("earningsHotEmpty"))}</p>`}
        </div>
      </section>
    </div>
    <p class="er-disclaimer" role="note">${a(n("earningsDisclaimer"))}</p>
  `}async function O(e="#er-root"){const t=typeof e=="string"?document.querySelector(e):e;if(!t)return{ok:!1};try{const s=await fetch(P);if(!s.ok)throw new Error(`HTTP ${s.status}`);const r=await s.json();return Z(t,r),t.dataset.jumpBound||(t.dataset.jumpBound="1",t.addEventListener("click",c=>{var u,m,h;const o=(m=(u=c.target).closest)==null?void 0:m.call(u,"[data-er-jump]");if(!o)return;const i=t.querySelector(`#${o.dataset.erJump}`);if(!i)return;const l=(h=window.matchMedia)==null?void 0:h.call(window,"(prefers-reduced-motion: reduce)").matches;i.scrollIntoView({behavior:l?"auto":"smooth",block:"start"}),i.focus({preventScroll:!0}),i.classList.remove("er-flash"),i.offsetWidth,i.classList.add("er-flash")})),{ok:!0,data:r}}catch(s){return t.innerHTML=`
      <div class="er-empty" role="status">
        <p>${a(n("earningsLoadError",{msg:s.message||String(s)}))}</p>
      </div>`,{ok:!1,error:s}}}export{f as daysBetweenYmd,N as earningsTiming,O as initEarnings,T as renderCard,J as renderEarningsSection,F as sameDayResultIn,z as scheduleGroups,I as whatItDoesText};
