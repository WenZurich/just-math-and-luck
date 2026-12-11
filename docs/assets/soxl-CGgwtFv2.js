import{e as s,t as l,n as R}from"./index-CaekkzjS.js";import{c as hs}from"./index-CaekkzjS.js";const ns="./data/soxl-desk.json";function ls(t){try{return new Date(t).toLocaleString(R(),{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+l("taipei")}catch{return t||"—"}}function x(t,e=2){return t==null||Number.isNaN(t)?null:Number(t).toLocaleString(R(),{minimumFractionDigits:e,maximumFractionDigits:e})}function g(t,e=2){return t==null||Number.isNaN(t)?null:`${t>0?"+":""}${Number(t).toFixed(e)}%`}function y(t,e=2){return t==null||Number.isNaN(t)?null:`${t>0?"+":(t<0,"")}${x(t,e)}`}const ts=/^近期沒有公開報導特別點名這檔/;function os(t){const e=Array.isArray(t)?t:[],o=e.filter(r=>r&&r.instrumentType==="cash_equivalent");if(o.length<2)return e.map(r=>({kind:"single",h:r}));const i=[];let p=!1;for(const r of e)if(r&&r.instrumentType==="cash_equivalent"){if(!p){p=!0;const $=o.filter(a=>Number.isFinite(a.weightPct));i.push({kind:"cashGroup",members:o,weightPct:$.length?$.reduce((a,v)=>a+v.weightPct,0):null,reasons:[...new Set(o.flatMap(a=>Array.isArray(a.reasons)?a.reasons:[]))],sources:[...new Set(o.flatMap(a=>Array.isArray(a.sources)?a.sources:[]))]})}}else i.push({kind:"single",h:r});return i}const w=6;function is(t){return t.map((e,o)=>({n:e,i:o,d:/^\d{4}-\d{2}-\d{2}/.test((e==null?void 0:e.published)||"")?e.published.slice(0,10):""})).sort((e,o)=>e.d===o.d?e.i-o.i:e.d?o.d&&e.d<o.d?1:-1:1).map(e=>e.n)}function rs(t){try{return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei"}).format(new Date(t))}catch{return null}}function cs(t,e){const o=/^\d{4}-\d{2}-\d{2}/.test(t||"")?Date.parse(t.slice(0,10)+"T00:00:00Z"):NaN,i=/^\d{4}-\d{2}-\d{2}$/.test(e||"")?Date.parse(e+"T00:00:00Z"):NaN;return!Number.isFinite(o)||!Number.isFinite(i)?null:Math.max(0,Math.round((i-o)/864e5))}function h(t){return t==null||Number.isNaN(t)||t===0?"sx-flat":t>0?"sx-up":"sx-down"}function as(t){return/overnight|extended|Blue Ocean|盤後|夜盤/i.test(String(t||""))}function us(t,e){var O,H,L;const o=(e==null?void 0:e.quote)||{},i=o.regularClose,p=(i==null?void 0:i.price)!=null&&as(o.session),r=p?{price:i.price,change:i.change,changePct:i.changePct,session:i.session||l("soxlRegularClose")}:{price:o.price,change:o.change,changePct:o.changePct,session:o.session},$=r.change,a=r.changePct,v=h(a??$),E=p?`<p class="sx-regular sx-overnight">${s(l("soxlOvernight"))}: $${s(x(o.price,2)||"—")}
        <span class="${h(o.changePct)}">${s(y(o.change,2)||"")} (${s(g(o.changePct,2)||"")})</span>
        ${o.session?` · ${s(o.session)}`:""}</p>`:(i==null?void 0:i.price)!=null?`<p class="sx-regular">${s(l("soxlRegularClose"))}: $${s(x(i.price,2))}
          <span class="${h(i.changePct)}">${s(y(i.change,2)||"")} (${s(g(i.changePct,2)||"")})</span>
          ${i.session?` · ${s(i.session)}`:""}</p>`:"",q=`
    <section class="sx-hero" aria-label="${s(l("soxlHeroLabel"))}">
      <div class="sx-hero-main">
        <div class="sx-symbol-row">
          <span class="sx-symbol">SOXL</span>
          <span class="sx-badge">3×</span>
          <span class="sx-fund">${s((e==null?void 0:e.fundName)||l("soxlFundFallback"))}</span>
        </div>
        <div class="sx-price-row ${v}"${p?"":' data-lq="soxl" data-lq-sym="SOXL"'}>
          <span class="sx-price"${p?"":' data-lq-field="price"'}>$${s(x(r.price,2)||"—")}</span>
          <span class="sx-chg">${s(y($,2)||"—")}</span>
          <span class="sx-chgp"${p?"":' data-lq-field="dayPct"'}>${s(g(a,2)||"—")}</span>
        </div>
        <p class="sx-session">${s(r.session||"")} · ${s(l("dataAsOf"))} ${s(ls(e==null?void 0:e.asOf))}</p>
        ${E}
      </div>
      <div class="sx-hero-side">
        <p class="sx-lev">${s(l("soxlLeverageNote"))}</p>
        <p class="sx-hold-date"><strong>${s(l("soxlHoldingsAsOf"))}</strong> ${s((e==null?void 0:e.holdingsAsOf)||"—")}
          <span class="sx-muted">（${s(l("soxlHoldingsNotSameDay"))}）</span></p>
      </div>
    </section>`,b=Array.isArray(e==null?void 0:e.events)?e.events:[],_=b.length?`<section class="sx-events" aria-label="${s(l("soxlEventsTitle"))}">
        <h3 class="sx-h3">${s(l("soxlEventsTitle"))}</h3>
        <ul class="sx-event-list">
          ${b.map(n=>`<li class="sx-event sx-sev-${s(n.severity||"info")}">
              <div class="sx-event-title">${s(n.title||"")}</div>
              <p class="sx-event-detail">${s(n.detail||"")}</p>
            </li>`).join("")}
        </ul>
      </section>`:"",m=is(Array.isArray(e==null?void 0:e.news)?e.news:[]),j=rs(e==null?void 0:e.asOf),N=(n,u)=>{const c=cs(n.published,j),d=c==null?"":c<=0?l("soxlNewsAgeToday"):l("soxlNewsAgeDays",{n:String(c)});return`<a class="sx-news-card${u===0?" sx-news-latest":""}" href="${s(n.url||"#")}" target="_blank" rel="noopener noreferrer">
              ${u===0&&c!=null&&c<=3?`<span class="sx-news-chip">${s(l("soxlNewsLatest"))}</span>`:""}
              <div class="sx-news-title">${s(n.title||"")}</div>
              ${n.published?`<div class="sx-news-meta"><time datetime="${s(n.published)}">${s(n.published)}</time>${d?` · ${s(d)}`:""}</div>`:""}
              ${n.summary?`<p class="sx-news-sum">${s(n.summary)}</p>`:""}
            </a>`},M=m.slice(0,w),f=m.slice(w),F=`
    <section class="sx-news" aria-label="${s(l("soxlNewsTitle"))}">
      <h3 class="sx-h3">${s(l("soxlNewsTitle"))}</h3>
      ${m.length?`<p class="sx-panel-lead sx-news-lead">${s(l("soxlNewsLead",{n:String(m.length)}))}</p>`:""}
      <div class="sx-news-list">
        ${m.length?M.map(N).join(""):`<p class="sx-empty">${s(l("soxlNewsEmpty"))}</p>`}
      </div>
      ${f.length?`<details class="sx-news-more">
        <summary>${s(l("soxlNewsOlder",{n:String(f.length)}))}</summary>
        <div class="sx-news-list">${f.map((n,u)=>N(n,u+w)).join("")}</div>
      </details>`:""}
    </section>`,A=Array.isArray(e==null?void 0:e.holdings)?e.holdings:[],W={equity:"soxlTypeEquity",cash_equivalent:"soxlTypeCash",swap:"soxlTypeSwap"},P=n=>l(W[n]||"soxlTypeOther"),G=n=>/^\d{4}-(\d{2})-(\d{2})$/.test(n||"")?`${Number(n.slice(5,7))}/${Number(n.slice(8,10))}`:n||"",U=((O=A.find(n=>n.changePctAsOf))==null?void 0:O.changePctAsOf)||null,T=n=>n.length?`<div class="sx-srcs">${n.slice(0,3).map((u,c)=>`<a href="${s(u)}" target="_blank" rel="noopener noreferrer">${s(l("soxlSourceN",{n:String(c+1)}))}</a>`).join(" · ")}</div>`:"",C=n=>ts.test(n)?`<li class="sx-generic">${s(l("soxlNoStockNews"))}</li>`:`<li>${s(n)}</li>`,Z=n=>{const u=n.instrumentType==="equity",c=n.ticker||P(n.instrumentType),d=h(n.changePct),V=h(n.contributionPct),ss=Array.isArray(n.reasons)?n.reasons:[],es=Array.isArray(n.sources)?n.sources:[],k=u?"—":l("soxlNoDailyMove");return`<tr class="sx-row sx-row-${s(n.instrumentType||"other")}">
        <td class="sx-cell-name">
          <div class="sx-tk">${s(String(c))}</div>
          <div class="sx-name">${s(n.name||"")}</div>
          ${n.instrumentType&&n.ticker?`<span class="sx-itype">${s(P(n.instrumentType))}</span>`:""}
        </td>
        <td class="sx-num" data-label="${s(l("soxlColWeight"))}">${n.weightPct!=null?s(x(n.weightPct,2))+"%":"—"}</td>
        <td class="sx-num ${d}" data-label="${s(l("soxlColReturn"))}">${n.changePct!=null?`${s(g(n.changePct,2))}${n.changePctAsOf?`<span class="sx-asof">${s(l("soxlReturnAsOf",{date:G(n.changePctAsOf)}))}</span>`:""}`:`<span class="sx-na">${s(k)}</span>`}</td>
        <td class="sx-num ${V}" data-label="${s(l("soxlColContrib"))}" title="${s(l("soxlContributionHint"))}">
          ${n.contributionPct!=null?`${s(y(n.contributionPct,3))} <span class="sx-unit">${s(l("soxlPp"))}</span>*`:`<span class="sx-na">${s(k)}</span>`}
        </td>
        <td class="sx-reasons" data-label="${s(l("soxlColReasons"))}">
          <ul>${ss.map(C).join("")}</ul>
          ${T(es)}
        </td>
      </tr>`},I=n=>{const u=`<span class="sx-na">${s(l("soxlNoDailyMove"))}</span>`;return`<tr class="sx-row sx-row-cash_equivalent sx-row-cash-group">
        <td class="sx-cell-name">
          <div class="sx-tk">${s(l("soxlTypeCash"))}</div>
          <div class="sx-name">${s(l("soxlCashGroupName",{n:String(n.members.length)}))}</div>
        </td>
        <td class="sx-num" data-label="${s(l("soxlColWeight"))}">${n.weightPct!=null?s(x(n.weightPct,2))+"%":"—"}</td>
        <td class="sx-num" data-label="${s(l("soxlColReturn"))}">${u}</td>
        <td class="sx-num" data-label="${s(l("soxlColContrib"))}">${u}</td>
        <td class="sx-reasons" data-label="${s(l("soxlColReasons"))}">
          <ul>${n.reasons.map(C).join("")}</ul>
          <details class="sx-cash-list">
            <summary>${s(l("soxlCashGroupList",{n:String(n.members.length)}))}</summary>
            <ul>${n.members.map(c=>`<li><span>${s(c.name||"")}</span><span class="sx-cash-w">${c.weightPct!=null?s(x(c.weightPct,2))+"%":"—"}</span></li>`).join("")}</ul>
          </details>
          ${T(n.sources)}
        </td>
      </tr>`},X=os(A).map(n=>n.kind==="cashGroup"?I(n):Z(n.h)).join(""),Y=e!=null&&e.holdingsAsOf?l("soxlHoldingsLeadDated",{date:e.holdingsAsOf,day:U||"—"}):l("soxlHoldingsLead"),S=((H=e==null?void 0:e.holdingsSource)==null?void 0:H.index_url)||((L=e==null?void 0:e.holdingsSource)==null?void 0:L.url),B=`
    <section class="sx-holdings" aria-label="${s(l("soxlHoldingsTitle"))}">
      <h3 class="sx-h3">${s(l("soxlHoldingsTitle"))}</h3>
      <p class="sx-panel-lead">${s(Y)}${S?` <a href="${s(S)}" target="_blank" rel="noopener noreferrer">SEC N-PORT</a>`:""}</p>
      <div class="sx-table-wrap">
        <table class="sx-table">
          <caption class="sx-sr-only">${s(l("soxlHoldingsTitle"))}</caption>
          <thead>
            <tr>
              <th scope="col">${s(l("soxlColName"))}</th>
              <th scope="col">${s(l("soxlColWeight"))}</th>
              <th scope="col">${s(l("soxlColReturn"))}</th>
              <th scope="col">${s(l("soxlColContrib"))}</th>
              <th scope="col">${s(l("soxlColReasons"))}</th>
            </tr>
          </thead>
          <tbody>${X||`<tr><td colspan="5">${s(l("soxlHoldingsEmpty"))}</td></tr>`}</tbody>
        </table>
      </div>
      <p class="sx-footnote">* ${s(l("soxlContributionHint"))}</p>
    </section>`,K=Array.isArray(e==null?void 0:e.overallUpReasons)?e.overallUpReasons:[],z=Array.isArray(e==null?void 0:e.overallDownReasons)?e.overallDownReasons:[],J=`
    <section class="sx-overall" aria-label="${s(l("soxlOverallTitle"))}">
      <h3 class="sx-h3">${s(l("soxlOverallTitle"))}</h3>
      <div class="sx-overall-grid">
        <article class="sx-card sx-card-up">
          <h4>${s(l("soxlWhyUp"))}</h4>
          <ul>${K.map(n=>`<li>${s(n)}</li>`).join("")||`<li>${s(l("earningsDataMissing"))}</li>`}</ul>
        </article>
        <article class="sx-card sx-card-down">
          <h4>${s(l("soxlWhyDown"))}</h4>
          <ul>${z.map(n=>`<li>${s(n)}</li>`).join("")||`<li>${s(l("earningsDataMissing"))}</li>`}</ul>
        </article>
      </div>
    </section>`,D=Array.isArray(e==null?void 0:e.disclaimers)?e.disclaimers:[],Q=D.length?`<ul class="sx-disc-list">${D.map(n=>`<li>${s(n)}</li>`).join("")}</ul>`:`<p>${s(l("soxlDisclaimer"))}</p>`;t.innerHTML=`
    ${q}
    ${_}
    ${F}
    ${B}
    ${J}
    <div class="sx-disclaimer" role="note">${Q}</div>
  `}async function xs(t="#sx-root"){const e=typeof t=="string"?document.querySelector(t):t;if(!e)return{ok:!1};try{const o=await fetch(ns);if(!o.ok)throw new Error(`HTTP ${o.status}`);const i=await o.json();return us(e,i),{ok:!0,data:i}}catch(o){return e.innerHTML=`
      <div class="sx-empty" role="status">
        <p>${s(l("soxlLoadError",{msg:o.message||String(o)}))}</p>
      </div>`,{ok:!1,error:o}}}export{w as SOXL_NEWS_HEAD,os as groupSoxlHoldings,xs as initSoxl,cs as newsAgeDays,hs as renderSoxlSection,is as sortNewsNewestFirst};
