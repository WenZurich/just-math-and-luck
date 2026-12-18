import{e as s,t as n,n as G}from"./index-CtGH1qOp.js";import{c as Ss}from"./index-CtGH1qOp.js";const us="./data/soxl-desk.json";function $s(t){try{return new Date(t).toLocaleString(G(),{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+n("taipei")}catch{return t||"—"}}function x(t,e=2){return t==null||Number.isNaN(t)?null:Number(t).toLocaleString(G(),{minimumFractionDigits:e,maximumFractionDigits:e})}function v(t,e=2){return t==null||Number.isNaN(t)?null:`${t>0?"+":""}${Number(t).toFixed(e)}%`}function w(t,e=2){return t==null||Number.isNaN(t)?null:`${t>0?"+":(t<0,"")}${x(t,e)}`}const ds=/^近期沒有公開報導特別點名這檔/;function gs(t){const e=Array.isArray(t)?t:[],o=e.filter(r=>r&&r.instrumentType==="cash_equivalent");if(o.length<2)return e.map(r=>({kind:"single",h:r}));const i=[];let $=!1;for(const r of e)if(r&&r.instrumentType==="cash_equivalent"){if(!$){$=!0;const d=o.filter(a=>Number.isFinite(a.weightPct));i.push({kind:"cashGroup",members:o,weightPct:d.length?d.reduce((a,f)=>a+f.weightPct,0):null,reasons:[...new Set(o.flatMap(a=>Array.isArray(a.reasons)?a.reasons:[]))],sources:[...new Set(o.flatMap(a=>Array.isArray(a.sources)?a.sources:[]))]})}}else i.push({kind:"single",h:r});return i}const P=6,F=12;function W(t){var e;return/^Direxion daily/i.test(String(((e=t==null?void 0:t.holdingsSource)==null?void 0:e.type)||""))}function hs(t){return!t||![t.equityPct,t.swapPct,t.totalExposurePct,t.cashPct].every(o=>Number.isFinite(o)&&o>=0)||Math.abs(t.equityPct+t.swapPct-t.totalExposurePct)>.01?null:{stocks:{pct:t.equityPct,n:t.equityCount},swaps:{pct:t.swapPct,n:t.swapLegs},total:t.totalExposurePct,times:t.totalExposurePct/100,cash:t.cashPct,stockShare:t.equityPct/t.totalExposurePct}}function ms(t){return t.map((e,o)=>({n:e,i:o,d:/^\d{4}-\d{2}-\d{2}/.test((e==null?void 0:e.published)||"")?e.published.slice(0,10):""})).sort((e,o)=>e.d===o.d?e.i-o.i:e.d?o.d&&e.d<o.d?1:-1:1).map(e=>e.n)}function ys(t){try{return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei"}).format(new Date(t))}catch{return null}}function vs(t,e){const o=/^\d{4}-\d{2}-\d{2}/.test(t||"")?Date.parse(t.slice(0,10)+"T00:00:00Z"):NaN,i=/^\d{4}-\d{2}-\d{2}$/.test(e||"")?Date.parse(e+"T00:00:00Z"):NaN;return!Number.isFinite(o)||!Number.isFinite(i)?null:Math.max(0,Math.round((i-o)/864e5))}function h(t){return t==null||Number.isNaN(t)||t===0?"sx-flat":t>0?"sx-up":"sx-down"}function ws(t){return/overnight|extended|Blue Ocean|盤後|夜盤/i.test(String(t||""))}function fs(t,e){var R,_,M;const o=(e==null?void 0:e.quote)||{},i=o.regularClose,$=(i==null?void 0:i.price)!=null&&ws(o.session),r=$?{price:i.price,change:i.change,changePct:i.changePct,session:i.session||n("soxlRegularClose")}:{price:o.price,change:o.change,changePct:o.changePct,session:o.session},d=r.change,a=r.changePct,f=h(a??d),U=$?`<p class="sx-regular sx-overnight">${s(n("soxlOvernight"))}: $${s(x(o.price,2)||"—")}
        <span class="${h(o.changePct)}">${s(w(o.change,2)||"")} (${s(v(o.changePct,2)||"")})</span>
        ${o.session?` · ${s(o.session)}`:""}</p>`:(i==null?void 0:i.price)!=null?`<p class="sx-regular">${s(n("soxlRegularClose"))}: $${s(x(i.price,2))}
          <span class="${h(i.changePct)}">${s(w(i.change,2)||"")} (${s(v(i.changePct,2)||"")})</span>
          ${i.session?` · ${s(i.session)}`:""}</p>`:"",I=`
    <section class="sx-hero" aria-label="${s(n("soxlHeroLabel"))}">
      <div class="sx-hero-main">
        <div class="sx-symbol-row">
          <span class="sx-symbol">SOXL</span>
          <span class="sx-badge">3×</span>
          <span class="sx-fund">${s((e==null?void 0:e.fundName)||n("soxlFundFallback"))}</span>
        </div>
        <div class="sx-price-row ${f}"${$?"":' data-lq="soxl" data-lq-sym="SOXL"'}>
          <span class="sx-price"${$?"":' data-lq-field="price"'}>$${s(x(r.price,2)||"—")}</span>
          <span class="sx-chg">${s(w(d,2)||"—")}</span>
          <span class="sx-chgp"${$?"":' data-lq-field="dayPct"'}>${s(v(a,2)||"—")}</span>
        </div>
        <p class="sx-session">${s(r.session||"")} · ${s(n("dataAsOf"))} ${s($s(e==null?void 0:e.asOf))}</p>
        ${U}
      </div>
      <div class="sx-hero-side">
        <p class="sx-lev">${s(n("soxlLeverageNote"))}</p>
        <p class="sx-hold-date"><strong>${s(n("soxlHoldingsAsOf"))}</strong> ${s((e==null?void 0:e.holdingsAsOf)||"—")}
          <span class="sx-muted">（${s(n(W(e)?"soxlHoldingsDailyNote":"soxlHoldingsNotSameDay"))}）</span></p>
      </div>
    </section>`,A=Array.isArray(e==null?void 0:e.events)?e.events:[],X=A.length?`<section class="sx-events" aria-label="${s(n("soxlEventsTitle"))}">
        <h3 class="sx-h3">${s(n("soxlEventsTitle"))}</h3>
        <ul class="sx-event-list">
          ${A.map(l=>`<li class="sx-event sx-sev-${s(l.severity||"info")}">
              <div class="sx-event-title">${s(l.title||"")}</div>
              <p class="sx-event-detail">${s(l.detail||"")}</p>
            </li>`).join("")}
        </ul>
      </section>`:"",g=ms(Array.isArray(e==null?void 0:e.news)?e.news:[]),Z=ys(e==null?void 0:e.asOf),S=(l,p)=>{const c=vs(l.published,Z),y=c==null?"":c<=0?n("soxlNewsAgeToday"):n("soxlNewsAgeDays",{n:String(c)});return`<a class="sx-news-card${p===0?" sx-news-latest":""}" href="${s(l.url||"#")}" target="_blank" rel="noopener noreferrer">
              ${p===0&&c!=null&&c<=3?`<span class="sx-news-chip">${s(n("soxlNewsLatest"))}</span>`:""}
              <div class="sx-news-title">${s(l.title||"")}</div>
              ${l.published?`<div class="sx-news-meta"><time datetime="${s(l.published)}">${s(l.published)}</time>${y?` · ${s(y)}`:""}</div>`:""}
              ${l.summary?`<p class="sx-news-sum">${s(l.summary)}</p>`:""}
            </a>`},Y=g.slice(0,P),b=g.slice(P),B=`
    <section class="sx-news" aria-label="${s(n("soxlNewsTitle"))}">
      <h3 class="sx-h3">${s(n("soxlNewsTitle"))}</h3>
      ${g.length?`<p class="sx-panel-lead sx-news-lead">${s(n("soxlNewsLead",{n:String(g.length)}))}</p>`:""}
      <div class="sx-news-list">
        ${g.length?Y.map(S).join(""):`<p class="sx-empty">${s(n("soxlNewsEmpty"))}</p>`}
      </div>
      ${b.length?`<details class="sx-news-more">
        <summary>${s(n("soxlNewsOlder",{n:String(b.length)}))}</summary>
        <div class="sx-news-list">${b.map((l,p)=>S(l,p+P)).join("")}</div>
      </details>`:""}
    </section>`,T=Array.isArray(e==null?void 0:e.holdings)?e.holdings:[],K={equity:"soxlTypeEquity",cash_equivalent:"soxlTypeCash",swap:"soxlTypeSwap"},C=l=>n(K[l]||"soxlTypeOther"),V=l=>/^\d{4}-(\d{2})-(\d{2})$/.test(l||"")?`${Number(l.slice(5,7))}/${Number(l.slice(8,10))}`:l||"",z=((R=T.find(l=>l.changePctAsOf))==null?void 0:R.changePctAsOf)||null,D=l=>l.length?`<div class="sx-srcs">${l.slice(0,3).map((p,c)=>`<a href="${s(p)}" target="_blank" rel="noopener noreferrer">${s(n("soxlSourceN",{n:String(c+1)}))}</a>`).join(" · ")}</div>`:"",E=l=>ds.test(l)?`<li class="sx-generic">${s(n("soxlNoStockNews"))}</li>`:`<li>${s(l)}</li>`,J=l=>{const p=l.instrumentType==="equity",c=l.ticker||C(l.instrumentType),y=h(l.changePct),as=h(l.contributionPct),ps=Array.isArray(l.reasons)?l.reasons:[],xs=Array.isArray(l.sources)?l.sources:[],j=p?"—":n("soxlNoDailyMove");return`<tr class="sx-row sx-row-${s(l.instrumentType||"other")}">
        <td class="sx-cell-name">
          <div class="sx-tk">${s(String(c))}</div>
          <div class="sx-name">${s(l.name||"")}</div>
          ${l.instrumentType&&l.ticker?`<span class="sx-itype">${s(C(l.instrumentType))}</span>`:""}
        </td>
        <td class="sx-num" data-label="${s(n("soxlColWeight"))}">${l.weightPct!=null?s(x(l.weightPct,2))+"%":"—"}</td>
        <td class="sx-num ${y}" data-label="${s(n("soxlColReturn"))}">${l.changePct!=null?`${s(v(l.changePct,2))}${l.changePctAsOf?`<span class="sx-asof">${s(n("soxlReturnAsOf",{date:V(l.changePctAsOf)}))}</span>`:""}`:`<span class="sx-na">${s(j)}</span>`}</td>
        <td class="sx-num ${as}" data-label="${s(n("soxlColContrib"))}" title="${s(n("soxlContributionHint"))}">
          ${l.contributionPct!=null?`${s(w(l.contributionPct,3))} <span class="sx-unit">${s(n("soxlPp"))}</span>*`:`<span class="sx-na">${s(j)}</span>`}
        </td>
        <td class="sx-reasons" data-label="${s(n("soxlColReasons"))}">
          <ul>${ps.map(E).join("")}</ul>
          ${D(xs)}
        </td>
      </tr>`},Q=l=>{const p=`<span class="sx-na">${s(n("soxlNoDailyMove"))}</span>`;return`<tr class="sx-row sx-row-cash_equivalent sx-row-cash-group">
        <td class="sx-cell-name">
          <div class="sx-tk">${s(n("soxlTypeCash"))}</div>
          <div class="sx-name">${s(n("soxlCashGroupName",{n:String(l.members.length)}))}</div>
        </td>
        <td class="sx-num" data-label="${s(n("soxlColWeight"))}">${l.weightPct!=null?s(x(l.weightPct,2))+"%":"—"}</td>
        <td class="sx-num" data-label="${s(n("soxlColReturn"))}">${p}</td>
        <td class="sx-num" data-label="${s(n("soxlColContrib"))}">${p}</td>
        <td class="sx-reasons" data-label="${s(n("soxlColReasons"))}">
          <ul>${l.reasons.map(E).join("")}</ul>
          <details class="sx-cash-list">
            <summary>${s(n("soxlCashGroupList",{n:String(l.members.length)}))}</summary>
            <ul>${l.members.map(c=>`<li><span>${s(c.name||"")}</span><span class="sx-cash-w">${c.weightPct!=null?s(x(c.weightPct,2))+"%":"—"}</span></li>`).join("")}</ul>
          </details>
          ${D(l.sources)}
        </td>
      </tr>`},H=gs(T).map(l=>l.kind==="cashGroup"?Q(l):J(l.h)),ss=H.slice(0,F).join(""),m=H.slice(F),k=W(e),es=e!=null&&e.holdingsAsOf?n(k?"soxlHoldingsLeadDaily":"soxlHoldingsLeadDated",{date:e.holdingsAsOf,day:z||"—"}):n("soxlHoldingsLead"),L=((_=e==null?void 0:e.holdingsSource)==null?void 0:_.index_url)||((M=e==null?void 0:e.holdingsSource)==null?void 0:M.url),ls=k?n("soxlSrcDaily"):"SEC N-PORT",O=`<thead>
            <tr>
              <th scope="col">${s(n("soxlColName"))}</th>
              <th scope="col">${s(n("soxlColWeight"))}</th>
              <th scope="col">${s(n("soxlColReturn"))}</th>
              <th scope="col">${s(n("soxlColContrib"))}</th>
              <th scope="col">${s(n("soxlColReasons"))}</th>
            </tr>
          </thead>`,u=hs(e==null?void 0:e.exposure),N=l=>`${x(l,2)}%`,ns=u?`<div class="sx-expo" role="group" aria-label="${s(n("soxlExpoTitle"))}">
        <h4 class="sx-expo-title">${s(n("soxlExpoTitle"))}</h4>
        <div class="sx-expo-bar" aria-hidden="true"><span class="sx-expo-seg sx-expo-seg-stk" style="width:${(u.stockShare*100).toFixed(1)}%"></span><span class="sx-expo-seg sx-expo-seg-swp"></span></div>
        <dl class="sx-expo-grid">
          <div class="sx-expo-item sx-expo-stk"><dt>${s(n("soxlExpoStocks",{n:String(u.stocks.n??"—")}))}</dt><dd>${s(N(u.stocks.pct))}</dd></div>
          <div class="sx-expo-item sx-expo-swp"><dt>${s(n("soxlExpoSwaps",{n:String(u.swaps.n??"—")}))}</dt><dd>${s(N(u.swaps.pct))}</dd></div>
          <div class="sx-expo-item sx-expo-tot"><dt>${s(n("soxlExpoTotal"))}</dt><dd>${s(N(u.total))}<span class="sx-expo-x">${s(n("soxlExpoTimes",{x:x(u.times,2)}))}</span></dd></div>
        </dl>
        <p class="sx-expo-plain">${s(n("soxlExpoPlain",{cash:x(u.cash,2)}))}</p>
      </div>`:"",ts=`
    <section class="sx-holdings" aria-label="${s(n("soxlHoldingsTitle"))}">
      <h3 class="sx-h3">${s(n("soxlHoldingsTitle"))}</h3>
      <p class="sx-panel-lead">${s(es)}${L?` <a href="${s(L)}" target="_blank" rel="noopener noreferrer">${s(ls)}</a>`:""}</p>
      ${ns}
      <div class="sx-table-wrap">
        <table class="sx-table">
          <caption class="sx-sr-only">${s(n("soxlHoldingsTitle"))}</caption>
          ${O}
          <tbody>${ss||`<tr><td colspan="5">${s(n("soxlHoldingsEmpty"))}</td></tr>`}</tbody>
        </table>
      </div>
      ${m.length?`<details class="sx-hold-more">
        <summary>${s(n("soxlHoldMore",{n:String(m.length)}))}</summary>
        <div class="sx-table-wrap">
          <table class="sx-table">
            <caption class="sx-sr-only">${s(n("soxlHoldMore",{n:String(m.length)}))}</caption>
            ${O}
            <tbody>${m.join("")}</tbody>
          </table>
        </div>
      </details>`:""}
      <p class="sx-footnote">* ${s(n("soxlContributionHint"))}</p>
    </section>`,os=Array.isArray(e==null?void 0:e.overallUpReasons)?e.overallUpReasons:[],is=Array.isArray(e==null?void 0:e.overallDownReasons)?e.overallDownReasons:[],rs=`
    <section class="sx-overall" aria-label="${s(n("soxlOverallTitle"))}">
      <h3 class="sx-h3">${s(n("soxlOverallTitle"))}</h3>
      <div class="sx-overall-grid">
        <article class="sx-card sx-card-up">
          <h4>${s(n("soxlWhyUp"))}</h4>
          <ul>${os.map(l=>`<li>${s(l)}</li>`).join("")||`<li>${s(n("earningsDataMissing"))}</li>`}</ul>
        </article>
        <article class="sx-card sx-card-down">
          <h4>${s(n("soxlWhyDown"))}</h4>
          <ul>${is.map(l=>`<li>${s(l)}</li>`).join("")||`<li>${s(n("earningsDataMissing"))}</li>`}</ul>
        </article>
      </div>
    </section>`,q=Array.isArray(e==null?void 0:e.disclaimers)?e.disclaimers:[],cs=q.length?`<ul class="sx-disc-list">${q.map(l=>`<li>${s(l)}</li>`).join("")}</ul>`:`<p>${s(n("soxlDisclaimer"))}</p>`;t.innerHTML=`
    ${I}
    ${X}
    ${B}
    ${ts}
    ${rs}
    <div class="sx-disclaimer" role="note">${cs}</div>
  `}async function Ns(t="#sx-root"){const e=typeof t=="string"?document.querySelector(t):t;if(!e)return{ok:!1};try{const o=await fetch(us);if(!o.ok)throw new Error(`HTTP ${o.status}`);const i=await o.json();return fs(e,i),{ok:!0,data:i}}catch(o){return e.innerHTML=`
      <div class="sx-empty" role="status">
        <p>${s(n("soxlLoadError",{msg:o.message||String(o)}))}</p>
      </div>`,{ok:!1,error:o}}}export{F as SOXL_HOLD_HEAD,P as SOXL_NEWS_HEAD,gs as groupSoxlHoldings,Ns as initSoxl,W as isDailyHoldings,vs as newsAgeDays,Ss as renderSoxlSection,ms as sortNewsNewestFirst,hs as soxlExposureView};
