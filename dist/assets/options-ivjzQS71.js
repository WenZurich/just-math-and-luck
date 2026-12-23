import{e,t as o,n as S,g as T}from"./index-BAh5A9BD.js";import{d as J}from"./index-BAh5A9BD.js";const N="./data/us-options-snapshot.json",R="book-mcmillan-options-handbook",b={"covered-call":["optionsSetupCoveredCall","optionsSetupCoveredCallBody","optionsSetupCoveredCallWarn"],"protective-put":["optionsSetupProtectivePut","optionsSetupProtectivePutBody","optionsSetupProtectivePutWarn"],"vertical-spread":["optionsSetupVertical","optionsSetupVerticalBody","optionsSetupVerticalWarn"],"calendar-diagonal":["optionsSetupCalendar","optionsSetupCalendarBody","optionsSetupCalendarWarn"],"straddle-strangle":["optionsSetupStraddle","optionsSetupStraddleBody","optionsSetupStraddleWarn"],butterfly:["optionsSetupButterfly","optionsSetupButterflyBody","optionsSetupButterflyWarn"]};function D(t,i){if(!t||typeof t!="object")return i;const n=T();return t[n]||t["zh-Hant"]||t.en||i}function C(t){return t&&D(t.titleLocalized,t.title)||""}function q(t){if(!t)return[];const i=t.plainTakeawaysLocalized;if(i&&typeof i=="object"){const n=T(),s=i[n]||i["zh-Hant"]||i.en;if(Array.isArray(s)&&s.length)return s}return Array.isArray(t.plainTakeaways)?t.plainTakeaways:[]}function I(t){try{return new Date(t).toLocaleString(S(),{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+o("taipei")}catch{return t||"—"}}function c(t,i=2){return t==null||Number.isNaN(t)?null:Number(t).toLocaleString(S(),{minimumFractionDigits:i,maximumFractionDigits:i})}function E(t,i=1){return t==null||Number.isNaN(t)?null:`${(t*100).toFixed(i)}%`}function h(t){return t==null||Number.isNaN(t)?null:`${(t*100).toFixed(1)}%`}function u(t,i=""){return t==null||t===""?"—":`<span class="uo-val">${e(String(t))}${i?e(i):""}</span>`}function f(t){return t==="pass"?o("optionsGatePass"):t==="watch"?o("optionsGateWatch"):t==="fail"?o("optionsGateFail"):o("optionsGateIncomplete")}function k(t){return t==="pass"?"uo-gate-pass":t==="watch"?"uo-gate-watch":t==="fail"?"uo-gate-fail":"uo-gate-incomplete"}function V(t){if(!t||t.incomplete||t.label==null)return o("optionsDataMissing");const i=Number(t.pct),n=t.pct!=null&&Number.isFinite(i),s=n?Math.abs(i).toFixed(2).replace(/\.?0+$/,""):"—";if(t.label==="up")return o("optionsTrendUp",{pct:s});if(t.label==="down")return o("optionsTrendDown",{pct:s});const r=n?`${i>0?"+":i<0?"−":""}${s}`:"—";return o("optionsTrendFlat",{pct:r})}function g(t){const i=/^(\d{4})-(\d{2})-\d{2}/.exec(String(t||""));return i?`${i[1]}/${Number(i[2])}`:null}function H(t){return t==="sec-companyfacts"?o("optionsSrcSec"):t==="yahoo-timeseries-operating-revenue"?o("optionsSrcYahooOpRev"):t==="yahoo-timeseries"?o("optionsSrcYahoo"):null}function F(t){if(!t||t.incomplete)return"";const i=g(t.latestQuarter),n=g(t.yearAgoQuarter);if(!i||!n)return"";const s=H(t.source);return o(s?"optionsTrendBasis":"optionsTrendBasisNoSrc",{q:i,prev:n,src:s||""})}function $(t){const i=F(t);return`${u(V(t))}${i?`<span class="uo-basis">${e(i)}</span>`:""}`}function w(t){const i=new Date(t);return!t||Number.isNaN(i.getTime())?null:new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York"}).format(i)}function A(t,i){var l;const n=t==null?void 0:t.earningsEvent,s=(l=t==null?void 0:t.options)==null?void 0:l.expiration,r=/^\d{4}-\d{2}-\d{2}$/;if(!n||!r.test(String(n.date||""))||!r.test(String(s||"")))return null;const a=w(i);return a&&n.date<a?null:{kind:n.date<=s?"before":"after",date:n.date,expiry:s,isEstimate:n.isEstimate===!0}}function x(t,i){const n=A(t,i);if(!n)return"";const s={ticker:t.ticker||"",date:n.date,expiry:n.expiry,est:n.isEstimate?o("optionsEarnEst"):""},r=n.kind==="before";return`
    <div class="uo-earn ${r?"uo-earn-before":"uo-earn-after"}" role="note">
      <p class="uo-earn-title">${e(o(r?"optionsEarnTitleBefore":"optionsEarnTitleAfter"))}</p>
      <p class="uo-earn-body">${e(o(r?"optionsEarnBefore":"optionsEarnAfter",s))}</p>
      <p class="uo-earn-src">${e(o("optionsEarnSrc"))}</p>
    </div>`}function O(t){return t==null?null:t>1.2?o("optionsSkewPutHeavy"):t<.8?o("optionsSkewCallHeavy"):o("optionsSkewBalanced")}function B(t){return t==="iv_rich"?o("optionsRegimeIvRich"):t==="iv_cheap"?o("optionsRegimeIvCheap"):t==="iv_fair"?o("optionsRegimeIvFair"):t==="iv_only"?o("optionsRegimeIvOnly"):"—"}function _(t){return t!=null&&t.primaryBook?t.primaryBook:null}function j(t){const i=_(t),n=C(i)||o("optionsBookFallbackTitle"),s=q(i),r=s.length?`<ul class="uo-takeaways">${s.map(a=>`<li>${e(a)}</li>`).join("")}</ul>`:`<p class="uo-muted">${e(o("researchNoTakeaways"))}</p>`;return`
    <details class="uo-book" aria-label="${e(o("optionsBookCite"))}">
      <summary class="uo-book-head">
        <span class="uo-book-badge">${e(o("optionsBookBadge"))}</span>
        <span class="uo-book-title">${e(n)}</span>
        <span class="uo-book-more">${e(o("optionsBookMore"))}</span>
      </summary>
      <p class="uo-book-lead">${e(o("optionsBookLead"))}</p>
      ${r}
      <p class="uo-book-link">
        <button type="button" class="uo-link-btn" data-jump="research">${e(o("optionsGotoResearch"))}</button>
        <span class="uo-muted">· ${e(R)}</span>
      </p>
    </details>`}function M(t){const i=t.fundamentals||{},n=t.quality||{},s=i.trailingPE??i.forwardPE,r=i.trailingPE!=null?"":i.forwardPE!=null?` <span class="uo-hint">(${e(o("optionsForwardPe"))})</span>`:"";return`
    <tr data-uo-ticker="${e(t.ticker)}" class="uo-q-row">
      <td>
        <button type="button" class="uo-ticker-btn" data-uo-select="${e(t.ticker)}">
          <span class="uo-ticker">${e(t.ticker)}</span>
          <span class="uo-name">${e(t.name||"")}</span>
        </button>
      </td>
      <td class="num">${u(c(s,1))}${r}</td>
      <td class="num">${u(c(i.priceToBook,2))}</td>
      <td class="num">${u(c(i.debtToEquity,1))}</td>
      <td class="num">${u(E(i.roe))}</td>
      <td>${$(i.revenueTrend)}</td>
      <td>${$(i.earningsTrend)}</td>
      <td><span class="uo-gate ${k(n.gate)}">${e(f(n.gate))}</span></td>
    </tr>`}function G(t){return t.map(i=>{const n=i.fundamentals||{},s=i.quality||{},r=n.trailingPE??n.forwardPE;return`
      <article class="uo-q-card" data-uo-ticker="${e(i.ticker)}">
        <button type="button" class="uo-ticker-btn" data-uo-select="${e(i.ticker)}">
          <span class="uo-ticker">${e(i.ticker)}</span>
          <span class="uo-name">${e(i.name||"")}</span>
        </button>
        <div class="uo-metrics">
          <div><span class="m-l">${e(o("optionsPe"))}</span> ${u(c(r,1))}</div>
          <div><span class="m-l">${e(o("optionsPb"))}</span> ${u(c(n.priceToBook,2))}</div>
          <div><span class="m-l">${e(o("optionsDebt"))}</span> ${u(c(n.debtToEquity,1))}</div>
          <div><span class="m-l">${e(o("optionsRoe"))}</span> ${u(E(n.roe))}</div>
          <div class="uo-m-trend"><span class="m-l">${e(o("optionsRevTrend"))}</span> ${$(n.revenueTrend)}</div>
          <div class="uo-m-trend"><span class="m-l">${e(o("optionsEarnTrend"))}</span> ${$(n.earningsTrend)}</div>
        </div>
        <span class="uo-gate ${k(s.gate)}">${e(f(s.gate))}</span>
      </article>`}).join("")}function Q(){return`
    <details class="uo-glossary fold-block">
      <summary>${e(o("optionsGlossaryTitle"))}</summary>
      <dl class="uo-dl">
        <div><dt>${e(o("optionsTermDelta"))}</dt><dd>${e(o("optionsDefDelta"))}</dd></div>
        <div><dt>${e(o("optionsTermIv"))}</dt><dd>${e(o("optionsDefIv"))}</dd></div>
        <div><dt>${e(o("optionsTermHv"))}</dt><dd>${e(o("optionsDefHv"))}</dd></div>
        <div><dt>${e(o("optionsTermAtm"))}</dt><dd>${e(o("optionsDefAtm"))}</dd></div>
        <div><dt>${e(o("optionsTermSkew"))}</dt><dd>${e(o("optionsDefSkew"))}</dd></div>
        <div><dt>${e(o("optionsTermProb"))}</dt><dd>${e(o("optionsDefProb"))}</dd></div>
      </dl>
    </details>`}function W(t){var a;const i=(t.setups||[]).filter(l=>b[l.id]);if(!i.length)return`<p class="uo-muted">${e(o("optionsNoSetups"))}</p>`;const n=i.filter(l=>l.volAligned).length,s=(a=i.find(l=>l.volRegime))==null?void 0:a.volRegime,r=o("optionsSetupsSummary",{ticker:t.ticker||"",regime:B(s),n,total:i.length});return`<p class="uo-setups-summary" role="note">${e(r)}</p>
  <div class="uo-setups">
    ${i.map(l=>{const[m,p,d]=b[l.id],v=l.volAligned?`<span class="uo-fit uo-fit-yes">${e(o("optionsSetupFitYes"))}</span>`:`<span class="uo-fit uo-fit-no">${e(o("optionsSetupFitNo"))}</span>`;return`
        <article class="uo-setup${l.volAligned?" is-aligned":""}">
          <div class="uo-setup-head"><h4>${e(o(m))}</h4>${v}</div>
          <p>${e(o(p))}</p>
          <p class="uo-risk-shape"><span class="uo-risk-k">${e(o("optionsRiskShape"))}</span>${e(o(d))}</p>
        </article>`}).join("")}
  </div>`}function z(t,i){var p,d;if(!t)return`<p class="uo-muted">${e(o("optionsPickTicker"))}</p>`;const n=t.options,s=t.blockers||[];if(!n)return`
      <div class="uo-blocker" role="status">
        <p><strong>${e(o("optionsChainBlocked"))}</strong></p>
        <p>${e(s.join(" · ")||o("optionsDataMissing"))}</p>
      </div>`;const r=O(n.putCallVolumeRatio),a=n.atmIv==null,l=n.historicalVol==null,m=a?"unknown":l?"iv_only":n.ivHvRatio>=1.25?"iv_rich":n.ivHvRatio<=.8?"iv_cheap":"iv_fair";return`
    <div class="uo-opt-head">
      <div>
        <div class="uo-ticker">${e(t.ticker)}</div>
        <div class="uo-name">${e(t.name||"")}</div>
      </div>
      <span class="uo-gate ${k((p=t.quality)==null?void 0:p.gate)}">${e(f((d=t.quality)==null?void 0:d.gate))}</span>
    </div>
    <p class="uo-opt-note">${e(o("optionsMcmillanFirst"))}</p>
    <div class="uo-opt-grid">
      <div class="uo-opt-metric">
        <div class="m-l">${e(o("optionsAtmIv"))}</div>
        <div class="m-v">${u(a?null:h(n.atmIv))}</div>
        <div class="uo-muted">${e(o("optionsExpiry"))}: ${e(n.expiration||"—")}</div>
      </div>
      <div class="uo-opt-metric">
        <div class="m-l">${e(o("optionsHv"))}</div>
        <div class="m-v">${u(l?null:h(n.historicalVol))}</div>
        <div class="uo-muted">${e(o("optionsIvHv"))}: ${n.ivHvRatio!=null?u(c(n.ivHvRatio,2)+"×"):u(null)}</div>
      </div>
      <div class="uo-opt-metric">
        <div class="m-l">${e(o("optionsVolRegime"))}</div>
        <div class="m-v">${e(B(m))}</div>
        <div class="uo-muted">${r?e(r):""}</div>
      </div>
      <div class="uo-opt-metric">
        <div class="m-l">${e(o("optionsCallPutVol"))}</div>
        <div class="m-v">${u(c(n.callVolume,0))} / ${u(c(n.putVolume,0))}</div>
        <div class="uo-muted">${e(o("optionsAtmStrike"))}: ${u(c(n.atmStrikeCall??n.atmStrikePut,1))}</div>
      </div>
    </div>
    ${x(t,i)}
    ${(()=>{const v=s.filter(L=>!/atmIv|options fields incomplete/i.test(String(L))||n.historicalVol==null&&!(n.callVolume||n.putVolume)),y=v.length?v:[];return y.length?`<p class="uo-warn">${e(o("optionsPartialBlocker"))}: ${e(y.join(" · "))}</p>`:""})()}
    <h4 class="uo-h">${e(o("optionsEduSetups"))}</h4>
    <p class="uo-panel-lead">${e(o("optionsEduSetupsLead"))}</p>
    ${W(t)}
    <p class="uo-disclaimer" role="note">${e(o("optionsDisclaimer"))}</p>
    ${Q()}
  `}function P(t,i,n){const s=Array.isArray(i==null?void 0:i.tickers)?i.tickers:[],r=s.find(a=>a.ticker===n.ticker)||s[0]||null;r&&(n.ticker=r.ticker),t.innerHTML=`
    ${j(i)}
    <p class="uo-meta">${e(o("dataAsOf"))} ${e(I(i==null?void 0:i.asOf))} · ${e(o("optionsUsOnly"))}</p>
        <div class="uo-panels">
      <section class="uo-panel uo-panel-opt" aria-label="${e(o("optionsViewTitle"))}">
        <h3 class="uo-panel-title">${e(o("optionsViewTitle"))}</h3>
        <p class="uo-panel-lead">${e(o("optionsViewLead"))}</p>
        <div class="uo-ticker-chips" role="tablist" aria-label="${e(o("ticker"))}">
          ${s.map(a=>{var l;return`
            <button type="button" class="uo-chip${a.ticker===n.ticker?" is-active":""}" data-uo-select="${e(a.ticker)}" role="tab" aria-selected="${a.ticker===n.ticker?"true":"false"}">${e(a.ticker)}${((l=A(a,i==null?void 0:i.asOf))==null?void 0:l.kind)==="before"?`<span class="uo-chip-earn" aria-hidden="true">${e(o("optionsEarnChip"))}</span><span class="uo-sr-only">${e(o("optionsEarnChipSr"))}</span>`:""}</button>`}).join("")}
        </div>
        <div class="uo-detail" id="uo-detail">
          ${z(r,i==null?void 0:i.asOf)}
        </div>
      </section>
      <section class="uo-panel" aria-label="${e(o("optionsQualityTitle"))}">
        <h3 class="uo-panel-title">${e(o("optionsQualityTitle"))}</h3>
        <p class="uo-panel-lead">${e(o("optionsQualityLead"))}</p>
        <div class="table-wrap uo-table-wrap">
          <table class="stock-table uo-table">
            <thead>
              <tr>
                <th scope="col">${e(o("ticker"))}</th>
                <th scope="col">${e(o("optionsPe"))}</th>
                <th scope="col">${e(o("optionsPb"))}</th>
                <th scope="col">${e(o("optionsDebt"))}</th>
                <th scope="col">${e(o("optionsRoe"))}</th>
                <th scope="col">${e(o("optionsRevTrend"))}</th>
                <th scope="col">${e(o("optionsEarnTrend"))}</th>
                <th scope="col">${e(o("optionsGate"))}</th>
              </tr>
            </thead>
            <tbody>
              ${s.length?s.map(M).join(""):`<tr><td colspan="8">${e(o("optionsEmpty"))}</td></tr>`}
            </tbody>
          </table>
        </div>
        <div class="uo-mobile">${s.length?G(s):`<p class="uo-muted">${e(o("optionsEmpty"))}</p>`}</div>
      </section>
    </div>
  `,t.querySelectorAll("[data-uo-select]").forEach(a=>{a.addEventListener("click",()=>{n.ticker=a.getAttribute("data-uo-select");const l=a.classList.contains("uo-chip")?"uo-chip":a.closest(".uo-mobile")?"uo-mobile-btn":"uo-table-btn";P(t,i,n);const m=l==="uo-chip"?t.querySelectorAll(".uo-chip"):l==="uo-mobile-btn"?t.querySelectorAll(".uo-mobile [data-uo-select]"):t.querySelectorAll(".uo-table [data-uo-select]"),p=Array.from(m).find(d=>d.getAttribute("data-uo-select")===n.ticker);p&&typeof p.focus=="function"&&p.focus({preventScroll:!0})})}),t.querySelectorAll("[data-uo-ticker]").forEach(a=>{a.classList.toggle("is-selected",a.getAttribute("data-uo-ticker")===n.ticker)})}async function K(t="#uo-root"){var n,s;const i=typeof t=="string"?document.querySelector(t):t;if(!i)return{ok:!1};try{const r=await fetch(N);if(!r.ok)throw new Error(`HTTP ${r.status}`);const a=await r.json(),l={ticker:((s=(n=a==null?void 0:a.tickers)==null?void 0:n[0])==null?void 0:s.ticker)||null};return P(i,a,l),{ok:!0,data:a}}catch(r){return i.innerHTML=`
      <div class="uo-blocker" role="alert">
        <p>${e(o("optionsLoadError",{msg:r.message||String(r)}))}</p>
      </div>`,{ok:!1,error:r}}}export{A as earningsVsExpiry,K as initOptions,g as quarterEndLabel,x as renderEarningsNote,J as renderOptionsSection,F as trendBasisLine,V as trendLabel};
