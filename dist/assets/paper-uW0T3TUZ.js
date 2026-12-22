import{t as s,n as P,b as N,e as a}from"./index-BCpLYYLQ.js";import{p as kt}from"./index-BCpLYYLQ.js";import{i as y,s as O,r as G}from"./paper-derivatives-math-DteBLPhJ.js";const J="./data/paper-portfolio.json";function k(t){return t==null||Number.isNaN(t)?"flat":t>0?"up":t<0?"down":"flat"}function D(t,e=2){return t==null||Number.isNaN(t)?"—":`${t>0?"+":""}${t.toFixed(e)}%`}function z(t,e=2){return t==null||Number.isNaN(t)?"—":Number(t).toLocaleString(P(),{minimumFractionDigits:e,maximumFractionDigits:e})}function R(t){return t==="USD"?"US$":t==="TWD"?"NT$":""}function C(t,e){if(t==null||Number.isNaN(t))return"—";const n=e==="TWD"?0:2;return`${R(e)}${z(t,n)}`}function q(t,e){if(t==null||Number.isNaN(t))return"—";const n=e==="TWD"?0:2,l=z(Math.abs(t),n);return l===z(0,n)?`${R(e)}${l}`:`${t>0?"+":"−"}${R(e)}${l}`}function b(t,e){if(t==null||Number.isNaN(t))return"—";const n=e==="TWD"&&t>=100?0:2;return`${R(e)}${z(t,n)}`}function E(t){return{"screen-buy":s("reasonScreenBuy"),add:s("reasonAdd"),stop:s("reasonStop"),"take-profit":s("reasonTakeProfit"),"momentum-break":s("reasonMomentumBreak"),"off-list":s("reasonOffList"),"limit-up-chase":s("reasonLimitUpChase"),"merger-conversion":s("reasonMergerConversion")}[t]||t||""}const M=t=>typeof t=="string"&&/^\d{4}-\d{2}-\d{2}/.test(t)?`${t.slice(5,7)}/${t.slice(8,10)}`:"";function A(t,e,n=""){if(!e)return`<div class="paper-win-col"><div class="win-name">${a(t)}</div><div class="paper-win"><div class="w-label">—</div><div class="w-val">—</div></div></div>`;const l=e.sinceInception?N("sinceInception",s("sinceInception")):a(y(e.days)?s("paperWinDays",{n:e.days}):e.label||""),i=e.sinceInception?e.fromDate?s("paperWinSince",{date:e.fromDate}):"":e.fromDate&&e.toDate?`${M(e.fromDate)} → ${M(e.toDate)}`:"";return`
    <div class="paper-win-col">
      <div class="win-name">${a(t)}</div>
      <div class="paper-win">
        <div class="w-label">${l}</div>
        <div class="w-val ${k(e.pct)}">${D(e.pct)}</div>
        ${i?`<div class="w-range">${a(i)}</div>`:""}
        ${n?`<div class="w-note">${a(n)}</div>`:""}
      </div>
    </div>`}function K(t){const e=[[s("weekPerf"),t==null?void 0:t.week],[s("monthPerf"),t==null?void 0:t.month],[s("quarterPerf"),t==null?void 0:t.quarter],[s("yearPerf"),t==null?void 0:t.year]],n=[],l=e.filter(([,i])=>i==null?void 0:i.sinceInception);for(const[i,c]of e)c!=null&&c.sinceInception||n.push(A(i,c));if(l.length===1)n.push(A(l[0][0],l[0][1]));else if(l.length>1){const i=l.map(([c])=>c).join(s("paperWinJoin"));n.push(A(i,l[0][1],s("paperWinNotYet")))}return`<div class="paper-windows paper-windows--n${n.length}" style="--win-n:${n.length}">${n.join("")}</div>`}function X(t){if(y(t==null?void 0:t.avgCostAtSale))return t.avgCostAtSale;if(y(t==null?void 0:t.avgCost))return t.avgCost;if(y(t==null?void 0:t.realizedPnl)&&y(t==null?void 0:t.price)&&y(t==null?void 0:t.qty)&&t.qty>0){const e=t.price-t.realizedPnl/t.qty;return y(e)?e:null}return null}function x(t,e){if(String((t==null?void 0:t.side)||"").toUpperCase()==="BUY")return{html:"—",cls:"flat",value:null,avgCost:null};const l=G(t),i=X(t);return l.status==="ok"&&y(l.value)?{html:q(l.value,e),cls:k(l.value),value:l.value,avgCost:i}:l.status==="open"?{html:a(s("realizedOpenOnly")),cls:"flat",value:null,avgCost:i}:{html:a(s("costMissing")),cls:"flat",value:null,avgCost:null}}function _(t,e){return t.length?t.map(n=>{var r;const l=x(n,e),i=y(l.avgCost)?`<div class="rp-cost">${a(s("avgCost"))} ${b(l.avgCost,e)}</div>`:"",c=U(n)?n.conversion:null;return`
      <tr${c?' class="trade-row--convert"':""}>
        <td><span class="ticker">${a(n.ticker)}</span></td>
        <td class="name-cell">${a(n.name||"")}</td>
        <td class="num">${(r=n.qty)==null?void 0:r.toLocaleString(P())}</td>
        <td class="num"${c?` title="${a(s("convertValuePer",{value:b(n.price,e)}))}"`:""}>${b(n.price,e)}</td>
        <td class="num ${l.cls}">${l.html}${i}</td>
        <td><span class="badge reason ${a(n.reason||"")}">${a(E(n.reason))}</span></td>
        <td class="why-cell"${n.reasonText&&B(n)!==n.reasonText?` title="${a(n.reasonText)}"`:""}>${a(B(n))}</td>
      </tr>`}).join(""):`<tr><td colspan="7" class="empty-cell">${a(s("noTradesToday"))}</td></tr>`}function w(t){return t.dayPct==null||Number.isNaN(t.dayPct)||t.mark==null||t.qty==null?null:t.mark*t.qty*t.dayPct/100}function tt(t,e){const n=((e==null?void 0:e.corporateActions)||[]).find(l=>l.ticker===t);return!n||!n.lastTradingDate||!e.asOfDate||n.lastTradingDate>=e.asOfDate?null:n}function Y(t,e){if(!e)return null;const n=tt(t,e);if(n)return{kind:"delisted",ca:n};const l=(e.missing||[]).find(c=>c.ticker===t);if(l)return{kind:"stale",why:l.why||""};const i=(e.quotes||[]).find(c=>c.ticker===t);return i?{kind:"held",session:i.session||"",source:i.source||""}:{kind:"scan"}}function W(t){const e=/^\d{4}-(\d{2})-(\d{2})$/.exec(t||"");return e?`${e[1]}/${e[2]}`:t||""}function et(t){if(!t||t.kind==="scan")return"";if(t.kind==="delisted"){const e=t.ca.acquirerTicker||t.ca.acquirer||"";return`<span class="pos-mark-src pos-mark-src--delisted">${a(s("markDelisted",{into:e}))}</span>`}return t.kind==="stale"?`<span class="pos-mark-src pos-mark-src--stale" title="${a(t.why)}">${a(s("markStale"))}</span>`:`<span class="pos-mark-src" title="${a(t.source)}">${a(s("markHeld",{date:W(t.session)}))}</span>`}function at(t,e,n,l){if(!t.length)return`<tr><td colspan="11" class="empty-cell">${a(s("noPositions"))}</td></tr>`;const c=n>0?n:t.reduce((o,u)=>o+(u.mark||0)*(u.qty||0),0),r=Object.fromEntries(["qty","mark","mktValue","dayPnl","dayPct","unrealizedPnl","unrealizedPct","costBasis","avgCost","weightPct"].map(o=>[o,a(s(o))]));return t.map(o=>{var S;const u=(o.mark||0)*(o.qty||0),d=(o.avgCost||0)*(o.qty||0),h=(o.mark-o.avgCost)*o.qty,f=o.avgCost?(o.mark-o.avgCost)/o.avgCost*100:0,m=Y(o.ticker,l),g=(m==null?void 0:m.kind)==="delisted",p=g?null:o.dayPct,v=g?null:w(o),T=c>0?u/c*100:null,$=o.name?a(o.name):"",L=et(m);return`
      <tr class="pos-row" data-lq="pos" data-lq-sym="${a(o.ticker)}"
          data-ticker="${a(o.ticker)}"
          data-lq-qty="${o.qty??""}" data-lq-avg="${o.avgCost??""}" data-lq-ccy="${a(e)}"
          data-lq-mark="${o.mark??""}" data-lq-daypct="${p??""}"${g?' data-lq-frozen="1"':""}
          tabindex="0">
        <td class="pos-sym">
          <span class="ticker">${a(o.ticker)}</span>
          ${$?`<span class="pos-name">${$}</span>`:""}
          ${L}
        </td>
        <td class="num" data-label="${r.qty}">${(S=o.qty)==null?void 0:S.toLocaleString(P())}</td>
        <td class="num" data-label="${r.mark}" data-lq-field="price">${b(o.mark,e)}</td>
        <td class="num" data-label="${r.mktValue}">${C(u,e)}</td>
        <td class="num ${k(v)}" data-label="${r.dayPnl}">${v==null?"—":q(v,e)}</td>
        <td class="num ${k(p)}" data-label="${r.dayPct}" data-lq-field="dayPct">${p==null?"—":D(p)}</td>
        <td class="num ${k(h)}" data-label="${r.unrealizedPnl}">${q(h,e)}</td>
        <td class="num ${k(f)}" data-label="${r.unrealizedPct}">${D(f)}</td>
        <td class="num" data-label="${r.costBasis}">${C(d,e)}</td>
        <td class="num" data-label="${r.avgCost}">${b(o.avgCost,e)}</td>
        <td class="num" data-label="${r.weightPct}">${T==null?"—":`${T.toFixed(2)}%`}</td>
      </tr>`}).join("")}function st(t,e,n){const l=e.currency,i=t==="TW"?s("paperBookTw"):s("paperBookUs"),c=C(e.startCash,l),r=(n==null?void 0:n.totalPnl)??e.equity-e.startCash,o=(n==null?void 0:n.totalPnlPct)??(e.startCash?(e.equity-e.startCash)/e.startCash*100:0),u=(n==null?void 0:n.realizedPnl)??e.realizedPnl??0,d=(n==null?void 0:n.unrealizedPnl)??(y(r)&&y(u)?r-u:null);return`
    <article class="paper-book">
      <h3 class="paper-book-title">${a(i)}</h3>
      <p class="paper-start">${N("principal",s("principal"))} ${c}</p>
      <div class="paper-kpis">
        <div class="paper-kpi paper-kpi--equity">
          <div class="k-label">${N("position",s("equity"))}</div>
          <div class="k-val" data-lq-kpi="equity">${C(e.equity,l)}</div>
          <div class="k-sub"><span class="k-sub-label">${a(s("cash"))}</span> <span class="k-sub-val" data-lq-kpi="cash">${C(e.cash,l)}</span></div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${a(s("totalPnl"))}</div>
          <div class="k-val ${k(r)}" data-lq-kpi="pnl">${q(r,l)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${a(s("totalPnlPct"))}</div>
          <div class="k-val ${k(o)}" data-lq-kpi="pnlPct">${D(o)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${a(s("realizedPnl"))}</div>
          <div class="k-val ${k(u)}" data-lq-kpi="realized">${q(u,l)}</div>
        </div>
        <div class="paper-kpi">
          <div class="k-label">${a(s("unrealizedPnl"))}</div>
          <div class="k-val ${k(d)}" data-lq-kpi="unrealized">${q(d,l)}</div>
        </div>
      </div>
      ${K(n)}
    </article>`}const nt={"停損：未實現報酬 ≤ −3%":"reasonPlainStop","漲停追價隔日急殺：買進時近漲停，今日日漲跌 ≤ −5%":"reasonPlainLimitUpChase","動能轉弱：未站上 SMA20 且當日跌超過 2%":"reasonPlainMomentumBreak",離開當日名單且未實現虧損:"reasonPlainOffList","停利：未實現報酬 ≥ +12%（賣一半或全數）":"reasonPlainTakeProfit","名單新開倉（單檔上限 8%）":"reasonPlainScreenBuy","名單新開倉（風險 1%、上限 8%）":"reasonPlainScreenBuyRisk","持續買進：仍在名單且未滿 8% 權益上限":"reasonPlainAdd"};function U(t){return String((t==null?void 0:t.side)||"").toUpperCase()==="CONVERT"&&(t==null?void 0:t.conversion)&&typeof t.conversion=="object"}function lt(t,e){const n=t.conversion;return s("convertFill",{qty:(t.qty??0).toLocaleString(P()),cash:C(n.cashTotal,e),whole:(n.wholeShares??0).toLocaleString(P()),into:n.acquirerTicker||""})}function B(t){if(U(t)){const i=t.conversion;return s("convertFill",{qty:(t.qty??0).toLocaleString(P()),cash:C(i.cashTotal,t.currency||(/\.(TW|TWO)$/i.test(t.ticker||"")?"TWD":"USD")),whole:(i.wholeShares??0).toLocaleString(P()),into:i.acquirerTicker||""})}const e=String((t==null?void 0:t.reasonText)||"").trim();if(!e)return"";const n=nt[e];if(n)return s(n);const l=E(t==null?void 0:t.reason);return l&&e.startsWith(l+"：")?e.slice(l.length+1):e}function Q(t,e){return t.length?t.map(n=>{var h;const l=U(n),i=String(n.side||"").toUpperCase()==="SELL"||l,c=l?s("convertTitle"):i?s("sell"):s("buy"),r=x(n,e),o=l?s("convertValuePer",{value:b(n.price,e)}):B(n),u=String(n.reasonText||""),d=i&&y(r.avgCost)?`<span class="pc-cost">${a(s("avgCost"))} ${b(r.avgCost,e)}</span>`:"";return`
      <div class="list-card paper-card${l?" paper-card--convert":""}">
        <div class="pc-row">
          <span class="pc-id"><span class="ticker">${a(n.ticker)}</span><span class="pc-name">${a(n.name||"")}</span></span>
          <span class="pc-fill">${l?`${a(c)} ${a(lt(n,e))}`:`${a(c)} ${(h=n.qty)==null?void 0:h.toLocaleString(P())} ${a(s("shares"))} <span class="pc-at">@</span> ${b(n.price,e)}`}</span>
        </div>
        <div class="pc-row pc-row--sub">
          <span class="pc-why"><span class="badge reason ${a(n.reason||"")}">${a(E(n.reason))}</span>${o?` <span class="pc-detail"${u&&u!==o?` title="${a(u)}"`:""}>${a(o)}</span>`:""}</span>
          ${i?`<span class="pc-pnl"><span class="${r.cls}"><span class="pc-lbl">${a(s("realizedPnl"))} </span>${r.html}</span>${d}</span>`:""}
        </div>
      </div>`}).join(""):`<div class="list-card empty-card">${a(s("noTradesToday"))}</div>`}function it(t,e){const n=(t||[]).filter(c=>String(c.side||"").toUpperCase()==="SELL");if(!n.length)return"";const l=O(n);if(!l.ok)return"";const i=l.missing>0?` · ${a(s("costMissingCount",{n:String(l.missing)}))}`:"";return`
    <p class="paper-realized-foot">
      ${a(s("sessionRealizedPnl"))}
      <strong class="${k(l.sum)}">${q(l.sum,e)}</strong>${i}
    </p>`}function j(t,e,n,{showSessionRealized:l=!1}={}){return`
    <div class="paper-table-block">
      <h4>${a(t)}</h4>
      <div class="table-wrap">
        <table class="stock-table paper-table">
          <thead>
            <tr>
              <th scope="col">${N("ticker",s("ticker"))}</th>
              <th scope="col">${a(s("name"))}</th>
              <th scope="col">${a(s("qty"))}</th>
              <th scope="col">${a(s("price"))}</th>
              <th scope="col" class="num">${a(s("realizedPnl"))}</th>
              <th scope="col">${a(s("reason"))}</th>
              <th scope="col">${a(s("note"))}</th>
            </tr>
          </thead>
          <tbody>${_(e,n)}</tbody>
        </table>
      </div>
      <div class="mobile-list">${Q(e,n)}</div>
      ${l?it(e,n):""}
    </div>`}const H=10;function rt(t,e,n){if(!t.length)return"";const l=new Map;for(const h of t){const f=h.date||"—";l.has(f)||l.set(f,[]),l.get(f).push(h)}const i=[...l.entries()],c=([h,f],m)=>{const g=f.filter(S=>String(S.side||"").toUpperCase()==="BUY").length,p=f.filter(S=>String(S.side||"").toUpperCase()==="CONVERT").length,v=f.length-g-p,T=f.filter(S=>["SELL","CONVERT"].includes(String(S.side||"").toUpperCase())),$=T.length?O(T):null,L=$&&$.ok?`<span class="th-pnl ${k($.sum)}">${a(s("histDayRealized"))} ${q($.sum,e)}</span>`:`<span class="th-pnl flat">${a(s("histNoSells"))}</span>`;return`
      <details class="trade-day"${m===0&&h!==n?" open":""}>
        <summary>
          <span class="th-date">${a(h)}</span>
          <span class="th-count">${a(s("histDayCount",{b:String(g),s:String(v)}))}${p?` · ${a(s("histDayConvert",{n:String(p)}))}`:""}</span>
          ${L}
        </summary>
        <div class="table-wrap">
          <table class="stock-table paper-table">
            <thead>
              <tr>
                <th scope="col">${N("ticker",s("ticker"))}</th>
                <th scope="col">${a(s("name"))}</th>
                <th scope="col">${a(s("qty"))}</th>
                <th scope="col">${a(s("price"))}</th>
                <th scope="col" class="num">${a(s("realizedPnl"))}</th>
                <th scope="col">${a(s("reason"))}</th>
                <th scope="col">${a(s("note"))}</th>
              </tr>
            </thead>
            <tbody>${_(f,e)}</tbody>
          </table>
        </div>
        <div class="mobile-list">${Q(f,e)}</div>
      </details>`},r=i.slice(0,H),o=i.slice(H),u=r.map(c).join("");let d="";if(o.length){const h=new Map;for(const p of o){const v=/^\d{4}-\d{2}/.test(p[0])?p[0].slice(0,7):"—";h.has(v)||h.set(v,[]),h.get(v).push(p)}const f=[...h.entries()].map(([p,v])=>{const T=v.flatMap(([,S])=>S.filter(Z=>["SELL","CONVERT"].includes(String(Z.side||"").toUpperCase()))),$=T.length?O(T):null,L=$&&$.ok?`<span class="tm-pnl ${k($.sum)}">${a(s("histMonthRealized"))} ${q($.sum,e)}</span>`:"";return`
        <div class="trade-month">
          <h5 class="trade-month-head">
            <span class="tm-month">${a(p)}</span>
            <span class="tm-count">${a(s("histMonthDays",{n:String(v.length)}))}</span>
            ${L}
          </h5>
          ${v.map(S=>c(S,-1)).join("")}
        </div>`}).join(""),m=o[o.length-1][0],g=o[0][0];d=`
      <details class="trade-older">
        <summary>
          <span class="to-label">${a(s("histOlderDays",{n:String(o.length)}))}</span>
          <span class="to-range">${a(m)} → ${a(g)}</span>
        </summary>
        ${f}
      </details>`}return`
    <div class="paper-table-block paper-history">
      <h4>${a(s("tradeHistory"))}</h4>
      <p class="paper-history-hint">${a(s("tradeHistoryHint",{n:String(i.length),total:String(t.length)}))}</p>
      ${u}
      ${d}
    </div>`}function ct(t,e){if(!e||!t.length)return"";const n=t.map(d=>Y(d.ticker,e)),l=n.filter(d=>(d==null?void 0:d.kind)==="held").length,i=n.filter(d=>(d==null?void 0:d.kind)==="stale").length,c=n.filter(d=>(d==null?void 0:d.kind)==="delisted").map(d=>d.ca),r=c.length,o=c.map(d=>ot(d,t.find(h=>h.ticker===d.ticker))).join("");if(!l&&!i&&!r)return`<p class="pos-mark-note">${a(s("markNoteAllScan"))}</p>`;const u=[s("markNoteScan",{n:String(t.length-l-i-r)})];return l&&u.push(s("markNoteHeld",{n:String(l)})),i&&u.push(s("markNoteStale",{n:String(i)})),r&&u.push(s("markNoteDelisted",{n:String(r)})),`<p class="pos-mark-note${i?" pos-mark-note--warn":""}" role="note">${a(u.join(s("listSep")))}</p>${o}`}function ot(t,e){const n=t.currency||"USD",l=(t.sources||[]).filter(r=>/^https:\/\//.test(r.url||"")).map(r=>`<a href="${a(r.url)}" target="_blank" rel="noopener noreferrer">${a(r.label||r.url)}</a>`).join("、"),i=s("delistedBody",{ticker:t.ticker,acquirer:t.acquirer||"",last:W(t.lastTradingDate),cash:b(t.cashPerShare,n),shares:String(t.sharesPerShare??""),into:t.acquirerTicker||""}),c=s("delistedLedger",{mark:b((e==null?void 0:e.mark)??t.lastClose,n),last:W(t.lastTradingDate),into:t.acquirerTicker||""});return`<div class="pos-ca-note" role="note">
      <p class="pos-ca-title"><strong>${a(s("delistedTitle",{ticker:t.ticker}))}</strong></p>
      <p>${a(i)}</p>
      <p>${a(c)}</p>
      ${l?`<p class="pos-ca-src">${a(s("delistedSource"))}${l}</p>`:""}
    </div>`}function dt(t,e,n,l){const i=l?{quotes:l.quotes||[],missing:l.missing||[],corporateActions:l.corporateActions||[],asOfDate:l.asOfDate||""}:null;return`
    <div class="paper-table-block paper-pos-block">
      <div class="pos-block-head">
        <h4>${a(s("positions"))}</h4>
        <span class="pos-scroll-hint">${a(s("posScrollHint"))}</span>
      </div>
      ${ct(t,i)}
      <div class="pos-scroll" role="region" tabindex="0" aria-label="${a(s("positions"))}">
        <table class="pos-table pos-table--cards">
          <thead>
            <tr>
              <th scope="col" class="pos-sym">${N("ticker",s("ticker"))}</th>
              <th scope="col" class="num">${a(s("qty"))}</th>
              <th scope="col" class="num">${a(s("mark"))}</th>
              <th scope="col" class="num">${a(s("mktValue"))}</th>
              <th scope="col" class="num">${a(s("dayPnl"))}</th>
              <th scope="col" class="num">${a(s("dayPct"))}</th>
              <th scope="col" class="num">${a(s("unrealizedPnl"))}</th>
              <th scope="col" class="num">${a(s("unrealizedPct"))}</th>
              <th scope="col" class="num">${a(s("costBasis"))}</th>
              <th scope="col" class="num">${a(s("avgCost"))}</th>
              <th scope="col" class="num">${a(s("weightPct"))}</th>
            </tr>
          </thead>
          <tbody>${at(t,e,n,i)}</tbody>
        </table>
      </div>
    </div>`}const F=t=>(t||[]).filter(e=>/^https:\/\//.test((e==null?void 0:e.url)||"")).map(e=>`<a href="${a(e.url)}" target="_blank" rel="noopener noreferrer">${a(e.label||e.url)}</a>`).join("、");function pt(t,e){const n=t.trades||[],l=n.filter(U);if(!l.length)return"";const i=l.slice().reverse().map(c=>{const r=c.conversion,o={ticker:c.ticker,acquirer:r.acquirer||r.acquirerTicker},u=s("caEventBody",{ticker:c.ticker,acquirer:o.acquirer,eff:r.effectiveSession,date:c.date,qty:(c.qty??0).toLocaleString(P()),cashPer:b(r.cashPerShare,e),ratio:String(r.sharesPerShare),into:r.acquirerTicker,cash:C(r.cashConsideration,e),whole:(r.wholeShares??0).toLocaleString(P()),frac:String(r.fractionalShares),px:b(r.acquirerPrice,e),cil:C(r.cashInLieu,e)}),d=s("caEventPnl",{value:C(r.considerationValue,e),per:b(c.price,e),cost:C(r.costBasis,e),pnl:q(c.realizedPnl,e)}),h=n.filter($=>$.ticker===r.acquirerTicker&&$.date>=c.date&&String($.side).toUpperCase()==="SELL"),f=(t.positions||[]).find($=>$.ticker===r.acquirerTicker),m=h.map($=>s("caEventFollowSold",{into:r.acquirerTicker,date:$.date,rule:E($.reason),qty:($.qty??0).toLocaleString(P()),price:b($.price,e),pnl:q($.realizedPnl,e)})).concat(f?[s("caEventFollowHeld",{into:r.acquirerTicker,qty:(f.qty??0).toLocaleString(P())})]:[]).join(" "),g=r.restatement,p=g?s("caEventRestated",{restatedOn:g.restatedOn,ticker:c.ticker,from:g.fromDate}):"",v=F(r.sources),T=F(r.priceSources);return`
      <div class="pos-ca-note paper-ca-event" role="note" data-ca-id="${a(c.corporateActionId||"")}">
        <p class="pos-ca-title"><strong>${a(c.ticker)} → ${a(r.acquirerTicker)}</strong> <span class="badge reason merger-conversion">${a(s("reasonMergerConversion"))}</span> <span class="ca-pnl ${k(c.realizedPnl)}">${q(c.realizedPnl,e)}</span></p>
        <p>${a(u)}</p>
        <p>${a(d)}</p>
        ${m?`<p>${a(m)}</p>`:""}
        ${p?`<p class="ca-restated">${a(p)}</p>`:""}
        ${v?`<p class="pos-ca-src">${a(s("delistedSource"))}${v}</p>`:""}
        ${T?`<p class="pos-ca-src">${a(s("caEventPriceSrc"))}${T}</p>`:""}
      </div>`}).join("");return`
    <div class="paper-table-block paper-ca-events">
      <h4>${a(s("caEventsTitle"))}</h4>
      ${i}
    </div>`}function V(t,e,n,l,i,c,r){if(!e)return"";const o=e.currency,u=[...e.trades||[]].sort((p,v)=>p.date<v.date?1:p.date>v.date?-1:0),d=u.filter(p=>p.date===l),h=d.filter(p=>p.side==="BUY"),f=d.filter(p=>p.side==="SELL"),m=d.filter(p=>p.side==="CONVERT"),g=c;return`
    <div class="paper-panel ${i?"active":""}" id="paper-panel-${t}" role="tabpanel" aria-labelledby="paper-tab-${a(t)}"
         data-lq-book="${a(t)}" data-lq-cash="${e.cash??""}"
         data-lq-start="${e.startCash??""}" data-lq-ccy="${a(o)}">
      ${st(t,e,n)}
      <p class="paper-session-note">${a(s("paperSession",{date:l||"—",inception:g}))}</p>
      ${j(`${s("buy")} ${l||""}`,h,o)}
      ${j(`${s("sell")} ${l||""}`,f,o,{showSessionRealized:!0})}
      ${m.length?j(`${s("convertTitle")} ${l||""}`,m,o):""}
      ${pt(e,o)}
      ${dt(e.positions||[],o,e.positionsValue,r)}
      ${rt(u,o,l)}
    </div>`}function I(t,e,n,l){const i=((l==null?void 0:l.actions)||[]).filter(c=>c.market===e);return!t||t.date!==n?null:{quotes:(t.quotes||[]).filter(c=>c.market===e),missing:(t.missing||[]).filter(c=>c.market===e&&!i.some(r=>r.ticker===c.ticker&&r.lastTradingDate<n)),corporateActions:i,asOfDate:n}}function ht(t){var r,o;if(!t||!t.books)return`
      <section class="section paper-section" id="paper">
        <h2 class="section-title">${N("paperTrade",s("paper"))}</h2>
        <p class="paper-missing">${a(s("paperMissing"))}</p>
      </section>`;const e=t.books.TW,n=t.books.US;let i=(t.asOf||"").slice(0,10);try{i=new Date(t.asOf).toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"})}catch{}const c=t.startDate||(e==null?void 0:e.startDate)||(n==null?void 0:n.startDate)||"2026-09-15";return`
    <section class="section paper-section" id="paper">
      <h2 class="section-title">${N("paperTrade",s("paper"))}</h2>
      <p class="paper-disclaimer" role="note">
        ${a(s("paperDisclaimer",{date:c}))}
      </p>
      <details class="paper-rules">
        <summary>${a(s("paperRules"))}</summary>
        <ul>
          <li>${a(s("paperRuleTw"))}</li>
          <li>${a(s("paperRuleUs"))}</li>
          <li>${a(s("paperRuleBuy"))}</li>
          <li>${a(s("paperRuleSell"))}</li>
          <li>${a(s("paperRuleCorp"))}</li>
          <li>${a(s("paperRuleOpt"))}</li>
          <li>${a(s("paperRuleTxf"))}</li>
        </ul>
      </details>
      <div class="tabs paper-tabs" role="tablist" aria-label="${a(s("market"))}">
        <button type="button" class="paper-tab-btn active" data-paper-tab="TW" id="paper-tab-TW" role="tab" aria-selected="true" aria-controls="paper-panel-TW">${a(s("paperTabTw"))}</button>
        <button type="button" class="paper-tab-btn" data-paper-tab="US" id="paper-tab-US" role="tab" aria-selected="false" aria-controls="paper-panel-US" tabindex="-1">${a(s("paperTabUs"))}</button>
      </div>
      ${V("TW",e,(r=t.metrics)==null?void 0:r.TW,i,!0,c,I(t.heldQuotes,"TW",i,t.corporateActions))}
      ${V("US",n,(o=t.metrics)==null?void 0:o.US,i,!1,c,I(t.heldQuotes,"US",i,t.corporateActions))}
    </section>`}function ft(t){const e=t.querySelectorAll(".paper-tab-btn");e.forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.paperTab;e.forEach(i=>{const c=i.dataset.paperTab===l;i.classList.toggle("active",c),i.setAttribute("aria-selected",c?"true":"false")}),t.querySelectorAll(".paper-panel").forEach(i=>{i.classList.toggle("active",i.id===`paper-panel-${l}`)})})})}async function vt(){const t=fetch("./data/corporate-actions.json").then(e=>e.ok?e.json():null).catch(()=>null);try{const e=await fetch(J);if(!e.ok)return null;const n=await e.json();try{const i=new Date(n.asOf).toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"});if(/^\d{4}-\d{2}-\d{2}$/.test(i)){const c=await fetch(`./data/paper-quotes/${i}.json`);c.ok&&(n.heldQuotes=await c.json())}}catch{}const l=await t;return l&&(n.corporateActions=l),n}catch{return null}}export{ft as bindPaperTabs,vt as loadPaperPortfolio,B as reasonDetail,ht as renderPaperSection,kt as renderPaperShell};
