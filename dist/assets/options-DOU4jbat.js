import{e,t as i,n as g,g as S}from"./index-D0ua-YZ9.js";import{r as K}from"./index-D0ua-YZ9.js";const L="./data/us-options-snapshot.json",R="book-mcmillan-options-handbook",h={"covered-call":["optionsSetupCoveredCall","optionsSetupCoveredCallBody","optionsSetupCoveredCallWarn"],"protective-put":["optionsSetupProtectivePut","optionsSetupProtectivePutBody","optionsSetupProtectivePutWarn"],"vertical-spread":["optionsSetupVertical","optionsSetupVerticalBody","optionsSetupVerticalWarn"],"calendar-diagonal":["optionsSetupCalendar","optionsSetupCalendarBody","optionsSetupCalendarWarn"],"straddle-strangle":["optionsSetupStraddle","optionsSetupStraddleBody","optionsSetupStraddleWarn"],butterfly:["optionsSetupButterfly","optionsSetupButterflyBody","optionsSetupButterflyWarn"]};function w(t,o){if(!t||typeof t!="object")return o;const s=S();return t[s]||t["zh-Hant"]||t.en||o}function E(t){return t&&w(t.titleLocalized,t.title)||""}function D(t){if(!t)return[];const o=t.plainTakeawaysLocalized;if(o&&typeof o=="object"){const s=S(),n=o[s]||o["zh-Hant"]||o.en;if(Array.isArray(n)&&n.length)return n}return Array.isArray(t.plainTakeaways)?t.plainTakeaways:[]}function N(t){try{return new Date(t).toLocaleString(g(),{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+i("taipei")}catch{return t||"—"}}function c(t,o=2){return t==null||Number.isNaN(t)?null:Number(t).toLocaleString(g(),{minimumFractionDigits:o,maximumFractionDigits:o})}function T(t,o=1){return t==null||Number.isNaN(t)?null:`${(t*100).toFixed(o)}%`}function y(t){return t==null||Number.isNaN(t)?null:`${(t*100).toFixed(1)}%`}function l(t,o=""){return t==null||t===""?"—":`<span class="uo-val">${e(String(t))}${o?e(o):""}</span>`}function f(t){return t==="pass"?i("optionsGatePass"):t==="watch"?i("optionsGateWatch"):t==="fail"?i("optionsGateFail"):i("optionsGateIncomplete")}function k(t){return t==="pass"?"uo-gate-pass":t==="watch"?"uo-gate-watch":t==="fail"?"uo-gate-fail":"uo-gate-incomplete"}function C(t){if(!t||t.incomplete||t.label==null)return i("optionsDataMissing");const o=Number(t.pct),s=t.pct!=null&&Number.isFinite(o),n=s?Math.abs(o).toFixed(2).replace(/\.?0+$/,""):"—";if(t.label==="up")return i("optionsTrendUp",{pct:n});if(t.label==="down")return i("optionsTrendDown",{pct:n});const r=s?`${o>0?"+":o<0?"−":""}${n}`:"—";return i("optionsTrendFlat",{pct:r})}function b(t){const o=/^(\d{4})-(\d{2})-\d{2}/.exec(String(t||""));return o?`${o[1]}/${Number(o[2])}`:null}function q(t){return t==="sec-companyfacts"?i("optionsSrcSec"):t==="yahoo-timeseries-operating-revenue"?i("optionsSrcYahooOpRev"):t==="yahoo-timeseries"?i("optionsSrcYahoo"):null}function H(t){if(!t||t.incomplete)return"";const o=b(t.latestQuarter),s=b(t.yearAgoQuarter);if(!o||!s)return"";const n=q(t.source);return i(n?"optionsTrendBasis":"optionsTrendBasisNoSrc",{q:o,prev:s,src:n||""})}function $(t){const o=H(t);return`${l(C(t))}${o?`<span class="uo-basis">${e(o)}</span>`:""}`}function I(t){return t==null?null:t>1.2?i("optionsSkewPutHeavy"):t<.8?i("optionsSkewCallHeavy"):i("optionsSkewBalanced")}function A(t){return t==="iv_rich"?i("optionsRegimeIvRich"):t==="iv_cheap"?i("optionsRegimeIvCheap"):t==="iv_fair"?i("optionsRegimeIvFair"):t==="iv_only"?i("optionsRegimeIvOnly"):"—"}function V(t){return t!=null&&t.primaryBook?t.primaryBook:null}function F(t){const o=V(t),s=E(o)||i("optionsBookFallbackTitle"),n=D(o),r=n.length?`<ul class="uo-takeaways">${n.map(a=>`<li>${e(a)}</li>`).join("")}</ul>`:`<p class="uo-muted">${e(i("researchNoTakeaways"))}</p>`;return`
    <details class="uo-book" aria-label="${e(i("optionsBookCite"))}">
      <summary class="uo-book-head">
        <span class="uo-book-badge">${e(i("optionsBookBadge"))}</span>
        <span class="uo-book-title">${e(s)}</span>
        <span class="uo-book-more">${e(i("optionsBookMore"))}</span>
      </summary>
      <p class="uo-book-lead">${e(i("optionsBookLead"))}</p>
      ${r}
      <p class="uo-book-link">
        <button type="button" class="uo-link-btn" data-jump="research">${e(i("optionsGotoResearch"))}</button>
        <span class="uo-muted">· ${e(R)}</span>
      </p>
    </details>`}function j(t){const o=t.fundamentals||{},s=t.quality||{},n=o.trailingPE??o.forwardPE,r=o.trailingPE!=null?"":o.forwardPE!=null?` <span class="uo-hint">(${e(i("optionsForwardPe"))})</span>`:"";return`
    <tr data-uo-ticker="${e(t.ticker)}" class="uo-q-row">
      <td>
        <button type="button" class="uo-ticker-btn" data-uo-select="${e(t.ticker)}">
          <span class="uo-ticker">${e(t.ticker)}</span>
          <span class="uo-name">${e(t.name||"")}</span>
        </button>
      </td>
      <td class="num">${l(c(n,1))}${r}</td>
      <td class="num">${l(c(o.priceToBook,2))}</td>
      <td class="num">${l(c(o.debtToEquity,1))}</td>
      <td class="num">${l(T(o.roe))}</td>
      <td>${$(o.revenueTrend)}</td>
      <td>${$(o.earningsTrend)}</td>
      <td><span class="uo-gate ${k(s.gate)}">${e(f(s.gate))}</span></td>
    </tr>`}function _(t){return t.map(o=>{const s=o.fundamentals||{},n=o.quality||{},r=s.trailingPE??s.forwardPE;return`
      <article class="uo-q-card" data-uo-ticker="${e(o.ticker)}">
        <button type="button" class="uo-ticker-btn" data-uo-select="${e(o.ticker)}">
          <span class="uo-ticker">${e(o.ticker)}</span>
          <span class="uo-name">${e(o.name||"")}</span>
        </button>
        <div class="uo-metrics">
          <div><span class="m-l">${e(i("optionsPe"))}</span> ${l(c(r,1))}</div>
          <div><span class="m-l">${e(i("optionsPb"))}</span> ${l(c(s.priceToBook,2))}</div>
          <div><span class="m-l">${e(i("optionsDebt"))}</span> ${l(c(s.debtToEquity,1))}</div>
          <div><span class="m-l">${e(i("optionsRoe"))}</span> ${l(T(s.roe))}</div>
          <div class="uo-m-trend"><span class="m-l">${e(i("optionsRevTrend"))}</span> ${$(s.revenueTrend)}</div>
          <div class="uo-m-trend"><span class="m-l">${e(i("optionsEarnTrend"))}</span> ${$(s.earningsTrend)}</div>
        </div>
        <span class="uo-gate ${k(n.gate)}">${e(f(n.gate))}</span>
      </article>`}).join("")}function O(){return`
    <details class="uo-glossary fold-block">
      <summary>${e(i("optionsGlossaryTitle"))}</summary>
      <dl class="uo-dl">
        <div><dt>${e(i("optionsTermDelta"))}</dt><dd>${e(i("optionsDefDelta"))}</dd></div>
        <div><dt>${e(i("optionsTermIv"))}</dt><dd>${e(i("optionsDefIv"))}</dd></div>
        <div><dt>${e(i("optionsTermHv"))}</dt><dd>${e(i("optionsDefHv"))}</dd></div>
        <div><dt>${e(i("optionsTermAtm"))}</dt><dd>${e(i("optionsDefAtm"))}</dd></div>
        <div><dt>${e(i("optionsTermSkew"))}</dt><dd>${e(i("optionsDefSkew"))}</dd></div>
        <div><dt>${e(i("optionsTermProb"))}</dt><dd>${e(i("optionsDefProb"))}</dd></div>
      </dl>
    </details>`}function M(t){var a;const o=(t.setups||[]).filter(u=>h[u.id]);if(!o.length)return`<p class="uo-muted">${e(i("optionsNoSetups"))}</p>`;const s=o.filter(u=>u.volAligned).length,n=(a=o.find(u=>u.volRegime))==null?void 0:a.volRegime,r=i("optionsSetupsSummary",{ticker:t.ticker||"",regime:A(n),n:s,total:o.length});return`<p class="uo-setups-summary" role="note">${e(r)}</p>
  <div class="uo-setups">
    ${o.map(u=>{const[d,p,v]=h[u.id],m=u.volAligned?`<span class="uo-fit uo-fit-yes">${e(i("optionsSetupFitYes"))}</span>`:`<span class="uo-fit uo-fit-no">${e(i("optionsSetupFitNo"))}</span>`;return`
        <article class="uo-setup${u.volAligned?" is-aligned":""}">
          <div class="uo-setup-head"><h4>${e(i(d))}</h4>${m}</div>
          <p>${e(i(p))}</p>
          <p class="uo-risk-shape"><span class="uo-risk-k">${e(i("optionsRiskShape"))}</span>${e(i(v))}</p>
        </article>`}).join("")}
  </div>`}function x(t){var d,p;if(!t)return`<p class="uo-muted">${e(i("optionsPickTicker"))}</p>`;const o=t.options,s=t.blockers||[];if(!o)return`
      <div class="uo-blocker" role="status">
        <p><strong>${e(i("optionsChainBlocked"))}</strong></p>
        <p>${e(s.join(" · ")||i("optionsDataMissing"))}</p>
      </div>`;const n=I(o.putCallVolumeRatio),r=o.atmIv==null,a=o.historicalVol==null,u=r?"unknown":a?"iv_only":o.ivHvRatio>=1.25?"iv_rich":o.ivHvRatio<=.8?"iv_cheap":"iv_fair";return`
    <div class="uo-opt-head">
      <div>
        <div class="uo-ticker">${e(t.ticker)}</div>
        <div class="uo-name">${e(t.name||"")}</div>
      </div>
      <span class="uo-gate ${k((d=t.quality)==null?void 0:d.gate)}">${e(f((p=t.quality)==null?void 0:p.gate))}</span>
    </div>
    <p class="uo-opt-note">${e(i("optionsMcmillanFirst"))}</p>
    <div class="uo-opt-grid">
      <div class="uo-opt-metric">
        <div class="m-l">${e(i("optionsAtmIv"))}</div>
        <div class="m-v">${l(r?null:y(o.atmIv))}</div>
        <div class="uo-muted">${e(i("optionsExpiry"))}: ${e(o.expiration||"—")}</div>
      </div>
      <div class="uo-opt-metric">
        <div class="m-l">${e(i("optionsHv"))}</div>
        <div class="m-v">${l(a?null:y(o.historicalVol))}</div>
        <div class="uo-muted">${e(i("optionsIvHv"))}: ${o.ivHvRatio!=null?l(c(o.ivHvRatio,2)+"×"):l(null)}</div>
      </div>
      <div class="uo-opt-metric">
        <div class="m-l">${e(i("optionsVolRegime"))}</div>
        <div class="m-v">${e(A(u))}</div>
        <div class="uo-muted">${n?e(n):""}</div>
      </div>
      <div class="uo-opt-metric">
        <div class="m-l">${e(i("optionsCallPutVol"))}</div>
        <div class="m-v">${l(c(o.callVolume,0))} / ${l(c(o.putVolume,0))}</div>
        <div class="uo-muted">${e(i("optionsAtmStrike"))}: ${l(c(o.atmStrikeCall??o.atmStrikePut,1))}</div>
      </div>
    </div>
    ${(()=>{const v=s.filter(P=>!/atmIv|options fields incomplete/i.test(String(P))||o.historicalVol==null&&!(o.callVolume||o.putVolume)),m=v.length?v:[];return m.length?`<p class="uo-warn">${e(i("optionsPartialBlocker"))}: ${e(m.join(" · "))}</p>`:""})()}
    <h4 class="uo-h">${e(i("optionsEduSetups"))}</h4>
    <p class="uo-panel-lead">${e(i("optionsEduSetupsLead"))}</p>
    ${M(t)}
    <p class="uo-disclaimer" role="note">${e(i("optionsDisclaimer"))}</p>
    ${O()}
  `}function B(t,o,s){const n=Array.isArray(o==null?void 0:o.tickers)?o.tickers:[],r=n.find(a=>a.ticker===s.ticker)||n[0]||null;r&&(s.ticker=r.ticker),t.innerHTML=`
    ${F(o)}
    <p class="uo-meta">${e(i("dataAsOf"))} ${e(N(o==null?void 0:o.asOf))} · ${e(i("optionsUsOnly"))}</p>
        <div class="uo-panels">
      <section class="uo-panel uo-panel-opt" aria-label="${e(i("optionsViewTitle"))}">
        <h3 class="uo-panel-title">${e(i("optionsViewTitle"))}</h3>
        <p class="uo-panel-lead">${e(i("optionsViewLead"))}</p>
        <div class="uo-ticker-chips" role="tablist" aria-label="${e(i("ticker"))}">
          ${n.map(a=>`
            <button type="button" class="uo-chip${a.ticker===s.ticker?" is-active":""}" data-uo-select="${e(a.ticker)}" role="tab" aria-selected="${a.ticker===s.ticker?"true":"false"}">${e(a.ticker)}</button>`).join("")}
        </div>
        <div class="uo-detail" id="uo-detail">
          ${x(r)}
        </div>
      </section>
      <section class="uo-panel" aria-label="${e(i("optionsQualityTitle"))}">
        <h3 class="uo-panel-title">${e(i("optionsQualityTitle"))}</h3>
        <p class="uo-panel-lead">${e(i("optionsQualityLead"))}</p>
        <div class="table-wrap uo-table-wrap">
          <table class="stock-table uo-table">
            <thead>
              <tr>
                <th>${e(i("ticker"))}</th>
                <th>${e(i("optionsPe"))}</th>
                <th>${e(i("optionsPb"))}</th>
                <th>${e(i("optionsDebt"))}</th>
                <th>${e(i("optionsRoe"))}</th>
                <th>${e(i("optionsRevTrend"))}</th>
                <th>${e(i("optionsEarnTrend"))}</th>
                <th>${e(i("optionsGate"))}</th>
              </tr>
            </thead>
            <tbody>
              ${n.length?n.map(j).join(""):`<tr><td colspan="8">${e(i("optionsEmpty"))}</td></tr>`}
            </tbody>
          </table>
        </div>
        <div class="uo-mobile">${n.length?_(n):`<p class="uo-muted">${e(i("optionsEmpty"))}</p>`}</div>
      </section>
    </div>
  `,t.querySelectorAll("[data-uo-select]").forEach(a=>{a.addEventListener("click",()=>{s.ticker=a.getAttribute("data-uo-select");const u=a.classList.contains("uo-chip")?"uo-chip":a.closest(".uo-mobile")?"uo-mobile-btn":"uo-table-btn";B(t,o,s);const d=u==="uo-chip"?t.querySelectorAll(".uo-chip"):u==="uo-mobile-btn"?t.querySelectorAll(".uo-mobile [data-uo-select]"):t.querySelectorAll(".uo-table [data-uo-select]"),p=Array.from(d).find(v=>v.getAttribute("data-uo-select")===s.ticker);p&&typeof p.focus=="function"&&p.focus({preventScroll:!0})})}),t.querySelectorAll("[data-uo-ticker]").forEach(a=>{a.classList.toggle("is-selected",a.getAttribute("data-uo-ticker")===s.ticker)})}async function Q(t="#uo-root"){var s,n;const o=typeof t=="string"?document.querySelector(t):t;if(!o)return{ok:!1};try{const r=await fetch(L);if(!r.ok)throw new Error(`HTTP ${r.status}`);const a=await r.json(),u={ticker:((n=(s=a==null?void 0:a.tickers)==null?void 0:s[0])==null?void 0:n.ticker)||null};return B(o,a,u),{ok:!0,data:a}}catch(r){return o.innerHTML=`
      <div class="uo-blocker" role="alert">
        <p>${e(i("optionsLoadError",{msg:r.message||String(r)}))}</p>
      </div>`,{ok:!1,error:r}}}export{Q as initOptions,b as quarterEndLabel,K as renderOptionsSection,H as trendBasisLine,C as trendLabel};
