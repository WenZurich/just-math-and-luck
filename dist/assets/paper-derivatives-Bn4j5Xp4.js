import{t as s,e as n,n as ne,g as ae}from"./index-BCjgPmC3.js";import{a as le,o as oe,b as F,f as Z,i as y,t as ye,c as _,d as $e,e as V,U as j,g as ce,h as Se,j as Y,r as ke}from"./paper-derivatives-math-DteBLPhJ.js";const R="jml-paper-deriv-v1",be="./data/us-options-snapshot.json",De="./data/txf-desk.json",de="./data/paper-derivatives.json",X="2026-09-15";function E(){return{cashAdj:0,marginHold:0,realizedPnl:0,positions:[],trades:[]}}function z(){return{version:1,startDate:X,cumulative:!0,US:E(),TW:E()}}function ue(){try{const e=localStorage.getItem(R);if(!e)return z();const t=JSON.parse(e);return!t||t.version!==1?z():{...z(),...t,US:{...E(),...t.US||{}},TW:{...E(),...t.TW||{}}}}catch{return z()}}function A(e){const t=le({US:{cashAdj:e.US.cashAdj,marginHold:e.US.marginHold,realizedPnl:e.US.realizedPnl},TW:{cashAdj:e.TW.cashAdj,marginHold:e.TW.marginHold,realizedPnl:e.TW.realizedPnl}});return t.ok?(localStorage.setItem(R,JSON.stringify(e)),!0):(console.error("paper-deriv blocked save:",t.error),!1)}function D(e,t=2){if(!Number.isFinite(e))return 0;const r=10**t;return Math.round(e*r)/r}function P(){return new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Taipei"})}function b(e,t=2){return e==null||Number.isNaN(e)?"—":Number(e).toLocaleString(ne(),{minimumFractionDigits:t,maximumFractionDigits:t})}function U(e,t){return e==null||Number.isNaN(e)?"—":`${t==="USD"?"US$":t==="TWD"?"NT$":""}${b(e,t==="TWD"?0:2)}`}function x(e,t){if(e==null||Number.isNaN(e))return"—";const r=t==="TWD"?0:2,i=t==="USD"?"US$":t==="TWD"?"NT$":"",l=b(Math.abs(e),r);return l===b(0,r)?`${i}${l}`:`${e>0?"+":"−"}${i}${l}`}function W(e){return e==null||Number.isNaN(e)?"flat":e>0?"up":e<0?"down":"flat"}function Pe(e){return`${e.underlying}|${e.expiry}|${e.strike}|${e.right}`}function Te(e){return`${e.code}|${e.month}`}async function Ue(){try{const e=await fetch(be);return e.ok?await e.json():null}catch{return null}}async function qe(){try{const e=await fetch(De);if(!e.ok)return null;const t=await e.json();return(t==null?void 0:t.market)!=="TW"||!(t!=null&&t.contracts)?null:t}catch{return null}}async function Me(){try{const e=await fetch(de);if(!e.ok)return null;const t=await e.json();if(!t||t.version!==1||t.booksSeparate!==!0)return null;const r={version:1,startDate:t.startDate||X,asOf:t.asOf||null,noteZh:t.noteZh||"",noteEn:t.noteEn||"",US:{...E(),...t.US||{}},TW:{...E(),...t.TW||{}}};return le({US:{cashAdj:r.US.cashAdj,marginHold:r.US.marginHold,realizedPnl:r.US.realizedPnl},TW:{cashAdj:r.TW.cashAdj,marginHold:r.TW.marginHold,realizedPnl:r.TW.realizedPnl}}).ok?r:null}catch{return null}}function pe(e){for(const t of["US","TW"])e[t].positions=(e[t].positions||[]).filter(r=>r.origin!=="server"),e[t].trades=(e[t].trades||[]).filter(r=>r.origin!=="server")}function me(e,t){if(!t)return e;const r=z();r.startDate=e.startDate||t.startDate||X,r.serverAsOf=t.asOf||null,r.noteZh=t.noteZh||"",r.noteEn=t.noteEn||"";for(const i of["US","TW"]){const l=t[i]||E(),a=e[i],o=i==="TW"?0:2,c=(l.positions||[]).map(m=>({...m,origin:"server"})),p=(a.positions||[]).filter(m=>m.origin!=="server");r[i]={cashAdj:D((l.cashAdj||0)+(a.cashAdj||0),o),marginHold:D((l.marginHold||0)+(a.marginHold||0),o),realizedPnl:D((l.realizedPnl||0)+(a.realizedPnl||0),o),positions:[...c,...p],trades:[...(l.trades||[]).map(m=>({...m,origin:"server"})),...(a.trades||[]).filter(m=>m.origin!=="server")],summaryZh:l.summaryZh||"",summaryEn:l.summaryEn||""}}return r}function J(e){return String(e||"").replace(/(來源|来源|Source|出典)\s*[:：]?\s*https?:\/\/\S+?(?=[。．.]?(\s|$))[。．.]?/g,"").replace(/https?:\/\/\S+/g,"").replace(/\s{2,}/g," ").trim()}function Ce(e,t){const r=(e==null?void 0:e.trades)||[],i=[...r].reverse().find(f=>f.reason==="expiry-settle");if(!i)return"";const l=t==="US"?"USD":"TWD",a=i.asset==="option",o=f=>a?f.underlying===i.underlying&&f.expiry===i.expiry&&f.strike===i.strike&&String(f.right).toLowerCase()===String(i.right).toLowerCase():f.code===i.code&&f.month===i.month,c=r.find(f=>f!==i&&f.reason!=="expiry-settle"&&o(f)),p=c?String(c.side||"").toUpperCase()==="BUY":null,m=Number(i.qty)||0,d=a?`${i.underlying} ${String(i.right||"").toUpperCase()} ${i.strike} · ${i.expiry}`:`${i.code} ${i.month}${i.name?` ${i.name}`:""}`,v=p==null?"":` · ${s(a?p?"paperDerivSettleBuyN":"paperDerivSettleSellN":p?"paperDerivSettleLongN":"paperDerivSettleShortN",{n:String(m)})}`,g=[];if(g.push([s("paperDerivContract"),`${n(d)}${n(v)}`]),c){const f=a?c.premium:c.price;y(f)&&g.push([s(a?"paperDerivSettleEntryPremium":"paperDerivSettleEntry"),`${n(a?`US$${b(f,2)}`:b(f,0))} <span class="ds-sub">${n(c.date||"")}</span>`])}if(a)y(i.officialClose)&&g.push([s("paperDerivSettleClose"),n(`US$${b(i.officialClose,2)}`)]);else{const f=i.officialSettlement??i.price;y(f)&&g.push([s("paperDerivSettlePrice"),n(b(f,0))])}y(i.realizedPnl)&&g.push([s("realizedPnl"),`<strong class="${W(i.realizedPnl)}">${x(i.realizedPnl,l)}</strong>`]),!a&&y(i.marginReleased)&&g.push([s("paperDerivSettleMarginBack"),n(U(i.marginReleased,l))]);const u=/^https:\/\//.test(i.sourceUrl||"")?i.sourceUrl:"",S=s(a?"paperDerivSettleSrcOpt":"paperDerivSettleSrcTw");return`
    <section class="deriv-settle" aria-label="${n(s("paperDerivSettleTitle"))}">
      <div class="ds-head">
        <span class="ds-title">${n(s("paperDerivSettleTitle"))}</span>
        <span class="ds-date">${n(i.date||"")}</span>
      </div>
      <dl class="ds-grid">
        ${g.map(([f,h])=>`<div class="ds-item"><dt>${n(f)}</dt><dd>${h}</dd></div>`).join("")}
      </dl>
      ${u?`<p class="ds-src">${n(s("paperDerivSettleSrc"))}<a href="${n(u)}" target="_blank" rel="noopener noreferrer">${n(S)}</a></p>`:""}
    </section>`}function G(e,t){const r=e==null?void 0:e[t];if(!r)return"";const i=Ce(r,t);if(i)return`<p class="paper-deriv-server">${n(s("paperDerivServerBook"))}</p>${i}`;const l=ae(),a=l==="en"||l==="ja"?r.summaryEn||r.summaryZh:r.summaryZh||r.summaryEn;if(!a&&!e.noteZh)return"";const o=l==="en"||l==="ja"?e.noteEn||e.noteZh:e.noteZh||e.noteEn;return`<p class="paper-deriv-server">${n(s("paperDerivServerBook"))}${a?` ${n(J(a))}`:""}${o?` ${n(J(o))}`:""}</p>`}function ve(e){const t=ae(),r=t==="en"||t==="ja"?e.fillSourceEn||e.fillSource:e.fillSource||e.fillSourceEn,i=e.openedAsOf||e.lastTradeAsOf||"";return`${r?`<span class="pos-name">${n(r)}</span>`:""}${i?`<span class="pos-name">asOf ${n(i)}</span>`:""}`}function fe(e,t,r){var a;const i=(a=e==null?void 0:e.books)==null?void 0:a[t],l=((i==null?void 0:i.positions)||[]).find(o=>o.ticker===r);return(l==null?void 0:l.qty)||0}function H(e,t,r){var o;const i=(o=e==null?void 0:e.books)==null?void 0:o[t],l=typeof(i==null?void 0:i.cash)=="number"?i.cash:0,a=r[t];return D(l+(a.cashAdj||0)-(a.marginHold||0),t==="TW"?0:2)}function ge(e,t,r){if(!e)return null;const i=t==="put"?e.puts:e.calls;return Array.isArray(i)&&i.find(a=>a.strike===r&&y(a.premium)&&a.premium>=0)||null}function ee(e,t){var a,o;const r=new Map(((t==null?void 0:t.tickers)||[]).map(c=>[c.ticker,c])),i=(t==null?void 0:t.asOf)||null,l=[];for(const c of e.US.positions){if(c.asset!=="option")continue;const p=r.get(c.underlying),m=(a=p==null?void 0:p.options)==null?void 0:a.paperChain,d=((o=p==null?void 0:p.options)==null?void 0:o.asOfUnderlying)??(p==null?void 0:p.price)??null;if((c.expiry&&P()>c.expiry?!0:c.expiry&&(!m||m.expiration!==c.expiry)&&P()>=c.expiry)&&y(d)){const u=Se({qtySigned:c.qtySigned,spot:d,strike:c.strike,right:c.right});if(u.ok){const S=Y({side:c.qtySigned>0?"sell":"buy",premium:u.settlePremium,contracts:Math.abs(c.qtySigned)});if(S.ok){const f=F({qtySigned:c.qtySigned,avgPremium:c.avgPremium,markPremium:u.settlePremium});e.US.cashAdj=D(e.US.cashAdj+S.cashDelta),y(f)&&(e.US.realizedPnl=D(e.US.realizedPnl+f)),e.US.trades.push({date:P(),asOf:i,market:"US",asset:"option",side:c.qtySigned>0?"SELL":"BUY",underlying:c.underlying,right:c.right,expiry:c.expiry,strike:c.strike,qty:Math.abs(c.qtySigned),premium:u.settlePremium,reason:"expiry-settle",reasonText:s("paperDerivExpirySettle"),realizedPnl:f??0});continue}}}const g=ge(m,c.right,c.strike);g?(c.markPremium=g.premium,c.markAsOf=i,c.markSource="chain"):y(c.markPremium)?c.markSource=c.markSource||"stored":(c.markPremium=c.avgPremium,c.markSource="last-fill",c.markAsOf=c.lastTradeAsOf||i),y(d)&&(c.spot=d),l.push(c)}e.US.positions=l}function te(e,t){var i;if(!(t!=null&&t.contracts))return;const r=[];for(const l of e.TW.positions){if(l.asset!=="futures")continue;const a=t.contracts[l.code];if(!a){r.push(l);continue}const o=a.near&&a.near.month===l.month&&a.near||a.next&&a.next.month===l.month&&a.next||(a.listed||[]).find(v=>v.month===l.month)||null,c=o==null?void 0:o.lastTradingDay,p=(i=t.calendar)==null?void 0:i.recentSettlement,m=p&&p.deliveryMonth===l.month&&String(p.contract||"").split("/").includes(l.code)&&y(p.finalSettlementPrice)&&p.finalSettlementPrice>0?p.finalSettlementPrice:null,d=c&&P()>c&&m||y(o==null?void 0:o.settle)&&o.settle||y(o==null?void 0:o.last)&&o.last||null;if(c&&P()>c&&y(d)){const v=Z({entryPrice:l.avgPrice,markPrice:d,code:l.code,contractsSigned:l.qtySigned}),g=_({contracts:Math.abs(l.qtySigned),initialMarginPerContract:l.initialMarginPerContract});y(v)&&(e.TW.cashAdj=D(e.TW.cashAdj+v,0),e.TW.realizedPnl=D(e.TW.realizedPnl+v,0)),y(g)&&(e.TW.marginHold=D(Math.max(0,e.TW.marginHold-g),0)),e.TW.trades.push({date:P(),asOf:t.asOf,market:"TW",asset:"futures",side:l.qtySigned>0?"SELL":"BUY",code:l.code,month:l.month,qty:Math.abs(l.qtySigned),price:d,reason:"expiry-settle",reasonText:s("paperDerivFutSettle"),realizedPnl:v??0,flagged:!m&&!y(o==null?void 0:o.settle)});continue}y(o==null?void 0:o.last)?(l.mark=o.last,l.markSource="desk-last"):y(o==null?void 0:o.settle)?(l.mark=o.settle,l.markSource="desk-settle"):(l.markSource="last-fill",y(l.mark)||(l.mark=l.avgPrice)),l.markAsOf=t.asOf,y(o==null?void 0:o.settle)&&(l.settle=o.settle),r.push(l)}e.TW.positions=r}function Oe({paper:e,state:t,optSnap:r,underlying:i,right:l,strike:a,expiry:o,side:c,contracts:p}){var L;if(l!=="call"&&l!=="put")return{ok:!1,error:s("paperDerivBadRight")};if(!Number.isInteger(p)||p<=0)return{ok:!1,error:s("paperDerivBadQty")};if(c!=="buy"&&c!=="sell")return{ok:!1,error:s("paperDerivBadSide")};const m=((r==null?void 0:r.tickers)||[]).find($=>$.ticker===i),d=(L=m==null?void 0:m.options)==null?void 0:L.paperChain;if(!d||!Array.isArray(d.calls))return{ok:!1,error:s("paperDerivNoChain")};if(o&&d.expiration&&o!==d.expiration)return{ok:!1,error:s("paperDerivExpiryMismatch")};const v=d.expiration,g=ge(d,l,Number(a));if(!g)return{ok:!1,error:s("paperDerivNoPremium")};const u=g.premium;if(!y(u)||u<0)return{ok:!1,error:s("paperDerivNoPremium")};const S=H(e,"US",t),f=`${i}|${v}|${Number(a)}|${l}`;let h=t.US.positions.find($=>Pe($)===f);const T=c==="buy"?p:-p;if(h&&Math.sign(h.qtySigned)!==0&&Math.sign(h.qtySigned)!==Math.sign(T)){const $=Math.min(Math.abs(h.qtySigned),p),q=Y({side:c,premium:u,contracts:$});if(!q.ok)return{ok:!1,error:q.error};if(c==="buy"){const w=V({freeCash:S,premium:u,contracts:$});if(!w.ok)return{ok:!1,error:s("paperDerivNeedCash",{need:U(w.need||q.notional,"USD")})}}const N=F({qtySigned:h.qtySigned>0?$:-$,avgPremium:h.avgPremium,markPremium:u});t.US.cashAdj=D(t.US.cashAdj+q.cashDelta),y(N)&&(t.US.realizedPnl=D(t.US.realizedPnl+N)),h.qtySigned+=h.qtySigned>0?-$:$,h.qtySigned===0&&(t.US.positions=t.US.positions.filter(w=>w!==h),h=null),t.US.trades.push({date:P(),asOf:r==null?void 0:r.asOf,market:"US",asset:"option",side:c==="buy"?"BUY":"SELL",underlying:i,right:l,expiry:v,strike:Number(a),qty:$,premium:u,reason:"user-close",reasonText:s("paperDerivUserClose"),realizedPnl:N??0});const K=p-$;if(K<=0)return A(t)?{ok:!0,premium:u,closed:$}:{ok:!1,error:s("paperDerivMathBlock")};p=K}if(c==="buy"){const $=V({freeCash:H(e,"US",t),premium:u,contracts:p});if(!$.ok)return{ok:!1,error:s("paperDerivNeedCash",{need:U($.need||u*j*p,"USD")})}}const M=Y({side:c,premium:u,contracts:p});if(!M.ok)return{ok:!1,error:M.error};t.US.cashAdj=D(t.US.cashAdj+M.cashDelta);const C=c==="buy"?p:-p;if(!h)h={asset:"option",underlying:i,name:(m==null?void 0:m.name)||i,right:l,expiry:v,strike:Number(a),qtySigned:C,avgPremium:u,markPremium:u,markAsOf:r==null?void 0:r.asOf,markSource:"fill",lastTradeAsOf:r==null?void 0:r.asOf,openedOn:P(),currency:"USD",multiplier:j},t.US.positions.push(h);else{const $=h.qtySigned+C,q=Math.abs(h.qtySigned),N=Math.abs(C);h.avgPremium=(h.avgPremium*q+u*N)/(q+N),h.qtySigned=$,h.markPremium=u,h.lastTradeAsOf=r==null?void 0:r.asOf}const k=fe(e,"US",i),O=ce({stockQty:k,optionRight:l,optionQtySigned:h.qtySigned,underlying:i});return t.US.trades.push({date:P(),asOf:r==null?void 0:r.asOf,market:"US",asset:"option",side:c==="buy"?"BUY":"SELL",underlying:i,right:l,expiry:v,strike:Number(a),qty:p,premium:u,reason:"user-open",reasonText:O?he(O):s("paperDerivUserOpen"),strategy:O,realizedPnl:0}),A(t)?{ok:!0,premium:u,strategy:O}:{ok:!1,error:s("paperDerivMathBlock")}}function Ne({paper:e,state:t,txf:r,code:i,month:l,side:a,contracts:o}){var M,C;if(i=String(i||"").toUpperCase(),i!=="TX"&&i!=="MTX")return{ok:!1,error:s("paperDerivBadCode")};if(!Number.isInteger(o)||o<=0)return{ok:!1,error:s("paperDerivBadQty")};if(a!=="buy"&&a!=="sell")return{ok:!1,error:s("paperDerivBadSide")};const c=(M=r==null?void 0:r.contracts)==null?void 0:M[i];if(!c)return{ok:!1,error:s("paperDerivNoTxf")};const p=ye(i);if(p==null||p!==c.multiplierTwdPerPoint)return{ok:!1,error:s("paperDerivBadMult")};const m=c.near&&c.near.month===l&&c.near||c.next&&c.next.month===l&&c.next||(c.listed||[]).find(k=>k.month===l);if(!m)return{ok:!1,error:s("paperDerivNoMonth")};const d=y(m.last)&&m.last||y(m.settle)&&m.settle||null;if(!y(d)||!(d>0))return{ok:!1,error:s("paperDerivNoFutPrice")};const v=typeof((C=c.margin)==null?void 0:C.initial)=="number"?c.margin.initial:null;if(!y(v)||!(v>0))return{ok:!1,error:s("paperDerivNoMargin")};const g=`${i}|${l}`;let u=t.TW.positions.find(k=>Te(k)===g);const S=a==="buy"?o:-o;if(u&&Math.sign(u.qtySigned)!==Math.sign(S)){const k=Math.min(Math.abs(u.qtySigned),o),O=u.qtySigned>0?k:-k,L=Z({entryPrice:u.avgPrice,markPrice:d,code:i,contractsSigned:O});if(!y(L))return{ok:!1,error:s("paperDerivMathBlock")};const $=_({contracts:k,initialMarginPerContract:u.initialMarginPerContract||v});t.TW.cashAdj=D(t.TW.cashAdj+L,0),t.TW.realizedPnl=D(t.TW.realizedPnl+L,0),y($)&&(t.TW.marginHold=D(Math.max(0,t.TW.marginHold-$),0)),u.qtySigned+=u.qtySigned>0?-k:k,u.qtySigned===0?(t.TW.positions=t.TW.positions.filter(N=>N!==u),u=null):u.mark=d,t.TW.trades.push({date:P(),asOf:r.asOf,market:"TW",asset:"futures",side:a==="buy"?"BUY":"SELL",code:i,month:l,qty:k,price:d,reason:"user-close",reasonText:s("paperDerivUserClose"),realizedPnl:L});const q=o-k;if(q<=0)return A(t)?{ok:!0,price:d,closed:k}:{ok:!1,error:s("paperDerivMathBlock")};o=q}const f=$e({freeCash:H(e,"TW",t),contracts:o,initialMarginPerContract:v});if(!f.ok)return{ok:!1,error:s("paperDerivNeedMargin",{need:U(f.hold||v*o,"TWD")})};const h=f.hold;t.TW.marginHold=D(t.TW.marginHold+h,0);const T=a==="buy"?o:-o;if(!u)u={asset:"futures",code:i,name:c.nameZh||i,month:l,qtySigned:T,avgPrice:d,mark:d,markAsOf:r.asOf,markSource:"fill",openedOn:P(),currency:"TWD",multiplier:p,initialMarginPerContract:v,lastTradingDay:m.lastTradingDay||null},t.TW.positions.push(u);else{const k=Math.abs(u.qtySigned),O=Math.abs(T);u.avgPrice=(u.avgPrice*k+d*O)/(k+O),u.qtySigned+=T,u.mark=d}return t.TW.trades.push({date:P(),asOf:r.asOf,market:"TW",asset:"futures",side:a==="buy"?"BUY":"SELL",code:i,month:l,qty:o,price:d,reason:"user-open",reasonText:s("paperDerivUserOpen"),realizedPnl:0,marginHold:h}),A(t)?{ok:!0,price:d,marginHold:h}:{ok:!1,error:s("paperDerivMathBlock")}}function he(e){if(!e)return"";const t=`paperDerivStrategy_${String(e).replace(/-/g,"_")}`,r=s(t);return r===t?e:r}function xe(e,t){return e.length?e.map(r=>{const i=F({qtySigned:r.qtySigned,avgPremium:r.avgPremium,markPremium:r.markPremium}),l=oe({qty:r.qtySigned,markPremium:r.markPremium}),a=ce({stockQty:fe(t,"US",r.underlying),optionRight:r.right,optionQtySigned:r.qtySigned,underlying:r.underlying}),o=r.qtySigned>0?s("paperDerivLong"):s("paperDerivShort");return`<tr>
        <td class="pos-sym"><span class="ticker">${n(r.underlying)}</span>
          <span class="pos-name">${n(r.right.toUpperCase())} ${n(String(r.strike))} ${n(r.expiry||"")}${r.contractSymbol?` · ${n(r.contractSymbol)}`:""}</span>
          ${a?`<span class="deriv-tag">${n(he(a))}</span>`:""}
          ${ve(r)}
        </td>
        <td class="num">${n(o)} ${Math.abs(r.qtySigned)}</td>
        <td class="num">${b(r.avgPremium,2)}</td>
        <td class="num">${b(r.markPremium,2)}</td>
        <td class="num">${U(l,"USD")}</td>
        <td class="num ${W(i)}">${x(i,"USD")}</td>
        <td class="num">${n(r.markSource||"—")}</td>
        <td class="num">${n((r.markAsOf||"").slice(0,16)||"—")}</td>
        <td class="num">×${j}</td>
      </tr>`}).join(""):`<tr><td colspan="9" class="empty-cell">${n(s("paperDerivNoOptPos"))}</td></tr>`}function We(e){return e.length?e.map(t=>{const r=Z({entryPrice:t.avgPrice,markPrice:t.mark,code:t.code,contractsSigned:t.qtySigned}),i=t.qtySigned>0?s("paperDerivLong"):s("paperDerivShort"),l=_({contracts:Math.abs(t.qtySigned),initialMarginPerContract:t.initialMarginPerContract});return`<tr>
        <td class="pos-sym"><span class="ticker">${n(t.code)}</span>
          <span class="pos-name">${n(t.name||"")} ${n(t.month)} · ${n(t.qtySigned>0?s("paperDerivLong"):s("paperDerivShort"))} ${Math.abs(t.qtySigned)}</span>
          ${ve(t)}
        </td>
        <td class="num">${n(i)} ${Math.abs(t.qtySigned)}${n(s("paperDerivContracts"))}</td>
        <td class="num">${b(t.avgPrice,0)}</td>
        <td class="num">${b(t.mark,0)}</td>
        <td class="num ${W(r)}">${x(r,"TWD")}</td>
        <td class="num">${U(l,"TWD")}</td>
        <td class="num">NT$${t.multiplier}/pt</td>
        <td class="num">${n(t.markSource||"—")}</td>
        <td class="num">${n(t.lastTradingDay||"—")}</td>
      </tr>`}).join(""):`<tr><td colspan="9" class="empty-cell">${n(s("paperDerivNoFutPos"))}</td></tr>`}function Le(e){const t=((e==null?void 0:e.tickers)||[]).filter(i=>{var l,a,o;return(o=(a=(l=i==null?void 0:i.options)==null?void 0:l.paperChain)==null?void 0:a.calls)==null?void 0:o.length});if(!t.length)return`<p class="paper-deriv-missing">${n(s("paperDerivNoChain"))}</p>`;const r=t.map(i=>`<option value="${n(i.ticker)}">${n(i.ticker)} · ${n(i.name||"")}</option>`).join("");return`
    <form class="paper-deriv-form" data-deriv-form="us-opt" autocomplete="off">
      <div class="pdf-row">
        <label>${n(s("paperDerivUnderlying"))}
          <select name="underlying" required>${r}</select>
        </label>
        <label>${n(s("paperDerivRight"))}
          <select name="right"><option value="call">Call</option><option value="put">Put</option></select>
        </label>
        <label>${n(s("paperDerivStrike"))}
          <select name="strike" required></select>
        </label>
        <label>${n(s("qty"))}
          <input name="qty" type="number" min="1" step="1" value="1" required />
        </label>
      </div>
      <div class="pdf-row pdf-meta">
        <span data-field="expiry">—</span>
        <span data-field="premium">—</span>
        <span data-field="debit">—</span>
      </div>
      <div class="pdf-actions">
        <button type="submit" name="side" value="buy" class="pdf-btn buy">${n(s("buy"))}</button>
        <button type="submit" name="side" value="sell" class="pdf-btn sell">${n(s("sell"))}</button>
      </div>
      <p class="pdf-msg" data-msg hidden></p>
    </form>`}function Ee(e){var r;if(!((r=e==null?void 0:e.contracts)!=null&&r.TX))return`<p class="paper-deriv-missing">${n(s("paperDerivNoTxf"))}</p>`;const t=["TX","MTX"].filter(i=>e.contracts[i]).map(i=>{const l=e.contracts[i];return`<option value="${i}">${n(i)} · ${n(l.nameZh||"")} · NT$${l.multiplierTwdPerPoint}/pt</option>`}).join("");return`
    <form class="paper-deriv-form" data-deriv-form="tw-fut" autocomplete="off">
      <div class="pdf-row">
        <label>${n(s("paperDerivFutCode"))}
          <select name="code" required>${t}</select>
        </label>
        <label>${n(s("paperDerivMonth"))}
          <select name="month" required></select>
        </label>
        <label>${n(s("qty"))}
          <input name="qty" type="number" min="1" step="1" value="1" required />
        </label>
      </div>
      <div class="pdf-row pdf-meta">
        <span data-field="price">—</span>
        <span data-field="margin">—</span>
        <span data-field="mult">—</span>
      </div>
      <div class="pdf-actions">
        <button type="submit" name="side" value="buy" class="pdf-btn buy">${n(s("paperDerivLong"))} / ${n(s("buy"))}</button>
        <button type="submit" name="side" value="sell" class="pdf-btn sell">${n(s("paperDerivShort"))} / ${n(s("sell"))}</button>
      </div>
      <p class="paper-deriv-margin-note">${n(s("paperDerivMarginNote"))}</p>
      <p class="pdf-msg" data-msg hidden></p>
    </form>`}function ze(e){return String(e||"").replace(/(NT|US)\$-(?=\d)/g,"−$1$")}function Ae(e,t){var m;const r=String(e.side||"").toUpperCase(),i=r==="BUY"||e.reason==="server-open"||e.reason==="user-open",l=e.asset==="option"?`${e.underlying||""} ${String(e.right||"").toUpperCase()} ${e.strike??""} ${e.expiry||""}`:`${e.code||""} ${e.month||""}`,a=e.premium!=null?e.premium:e.price;let o="—",c="flat";if(i||r==="BUY")o=n(s("realizedOpenOnly"));else{const d=ke({...e,side:r==="SELL"||r==="CLOSE"?"SELL":e.side});d.status==="ok"&&y(d.value)?(o=x(d.value,t),c=W(d.value)):d.status==="missing-cost"?o=n(s("costMissing")):o=n(s("realizedOpenOnly"))}const p=e.reason==="expiry-settle"?s("paperDerivSettleSide"):r==="BUY"?s("buy"):r==="SELL"?s("sell"):r;return{date:e.date||"",label:l.trim()||"—",sideTxt:p,qty:((m=e.qty)==null?void 0:m.toLocaleString(ne()))??"—",pxTxt:b(a,t==="TWD"?0:2),rpHtml:o,rpCls:c,showRp:!(i||r==="BUY"),why:ze(e.reasonText||e.reason||"")}}function re(e,t){const r=[...e||[]].sort((a,o)=>a.date<o.date?1:a.date>o.date?-1:0).slice(0,20).map(a=>Ae(a,t));if(!r.length)return"";const i=r.map(a=>`<tr>
        <td>${n(a.date)}</td>
        <td>${n(a.label)}</td>
        <td>${n(a.sideTxt)}</td>
        <td class="num">${a.qty}</td>
        <td class="num">${a.pxTxt}</td>
        <td class="num ${a.rpCls}">${a.rpHtml}</td>
        <td class="why-cell">${n(a.why)}</td>
      </tr>`).join(""),l=r.map(a=>`
      <div class="list-card paper-card deriv-fill-card">
        <div class="pc-row">
          <span class="ticker">${n(a.label)}</span>
          <span class="pc-name">${n(a.date)}</span>
        </div>
        <div class="pc-row">
          <span class="pc-fill">${n(a.sideTxt)} ${a.qty}${n(s("paperDerivContracts"))} <span class="pc-at">@</span> ${a.pxTxt}</span>
          ${a.showRp?`<span class="pc-pnl"><span class="${a.rpCls}"><span class="pc-lbl">${n(s("realizedPnl"))} </span>${a.rpHtml}</span></span>`:""}
        </div>
        ${a.why?`<p class="pc-why">${n(a.why)}</p>`:""}
      </div>`).join("");return`
    <div class="paper-deriv-fills">
      <h5>${n(s("paperDerivFills"))}</h5>
      <div class="table-wrap">
        <table class="stock-table paper-table">
          <thead>
            <tr>
              <th scope="col">${n(s("tradeDate"))}</th>
              <th scope="col">${n(s("paperDerivContract"))}</th>
              <th scope="col">${n(s("buy"))}/${n(s("sell"))}</th>
              <th scope="col" class="num">${n(s("qty"))}</th>
              <th scope="col" class="num">${n(s("price"))}</th>
              <th scope="col" class="num">${n(s("realizedPnl"))}</th>
              <th scope="col">${n(s("note"))}</th>
            </tr>
          </thead>
          <tbody>${i}</tbody>
        </table>
      </div>
      <div class="mobile-list">${l}</div>
    </div>`}function ie(e,t,r,{optSnap:i,txf:l}){var v;if(!((v=t==null?void 0:t.books)==null?void 0:v[e]))return"";const o=r[e],c=H(t,e,r);if(e==="US"){const g=(o.positions||[]).filter(f=>f.asset==="option");let u=0,S=0;for(const f of g){const h=oe({qty:f.qtySigned,markPremium:f.markPremium}),T=F({qtySigned:f.qtySigned,avgPremium:f.avgPremium,markPremium:f.markPremium});y(h)&&(u+=h),y(T)&&(S+=T)}return`
      <div class="paper-deriv" data-deriv-market="US">
        <div class="paper-deriv-head">
          <h4>${n(s("paperDerivUsTitle"))}</h4>
          <p class="paper-deriv-lead">${n(s("paperDerivUsLead"))}</p>
          ${G(r,"US")}
        </div>
        <div class="paper-deriv-kpis">
          <div><div class="k-label">${n(s("paperDerivFreeCash"))}</div><div class="k-val">${U(c,"USD")}</div></div>
          <div><div class="k-label">${n(s("paperDerivOptMv"))}</div><div class="k-val">${U(u,"USD")}</div></div>
          <div><div class="k-label">${n(s("unrealizedPnl"))}</div><div class="k-val ${W(S)}">${x(S,"USD")}</div></div>
          <div><div class="k-label">${n(s("realizedPnl"))}</div><div class="k-val ${W(o.realizedPnl)}">${x(o.realizedPnl,"USD")}</div></div>
        </div>
        ${Le(i)}
        <p class="paper-deriv-open-note">${n(s("paperDerivPnlNote"))}</p>
        ${g.length?"":`<p class="deriv-empty">${n(s("paperDerivNoOptPos"))}</p>`}
        <div class="pos-scroll" role="region" tabindex="0" aria-label="${n(s("paperDerivContract"))}"${g.length?"":" hidden"}>
          <table class="pos-table deriv-table">
            <thead><tr>
              <th scope="col">${n(s("paperDerivContract"))}</th>
              <th scope="col" class="num">${n(s("qty"))}</th>
              <th scope="col" class="num">${n(s("avgCost"))}</th>
              <th scope="col" class="num">${n(s("mark"))}</th>
              <th scope="col" class="num">${n(s("mktValue"))}</th>
              <th scope="col" class="num">${n(s("unrealizedPnl"))}</th>
              <th scope="col" class="num">${n(s("paperDerivMarkSrc"))}</th>
              <th scope="col" class="num">asOf</th>
              <th scope="col" class="num">mult</th>
            </tr></thead>
            <tbody>${xe(g,t)}</tbody>
          </table>
        </div>
        ${re(o.trades,"USD")}
      </div>`}const p=(o.positions||[]).filter(g=>g.asset==="futures");let m=0;for(const g of p){const u=Z({entryPrice:g.avgPrice,markPrice:g.mark,code:g.code,contractsSigned:g.qtySigned});y(u)&&(m+=u)}const d=(l==null?void 0:l.sessionDate)||"—";return`
    <div class="paper-deriv" data-deriv-market="TW">
      <div class="paper-deriv-head">
        <h4>${n(s("paperDerivTwTitle"))}</h4>
        <p class="paper-deriv-lead">${n(s("paperDerivTwLead",{session:d}))}</p>
        ${G(r,"TW")}
      </div>
      <div class="paper-deriv-kpis">
        <div><div class="k-label">${n(s("paperDerivFreeCash"))}</div><div class="k-val">${U(c,"TWD")}</div></div>
        <div><div class="k-label">${n(s("paperDerivMarginHold"))}</div><div class="k-val">${U(o.marginHold,"TWD")}</div></div>
        <div><div class="k-label">${n(s("unrealizedPnl"))}</div><div class="k-val ${W(m)}">${x(m,"TWD")}</div></div>
        <div><div class="k-label">${n(s("realizedPnl"))}</div><div class="k-val ${W(o.realizedPnl)}">${x(o.realizedPnl,"TWD")}</div></div>
      </div>
      ${Ee(l)}
      <p class="paper-deriv-open-note">${n(s("paperDerivPnlNote"))}</p>
      ${p.length?"":`<p class="deriv-empty">${n(s("paperDerivNoFutPos"))}</p>`}
      <div class="pos-scroll" role="region" tabindex="0" aria-label="${n(s("paperDerivContract"))}"${p.length?"":" hidden"}>
        <table class="pos-table deriv-table pos-table">
          <thead><tr>
            <th scope="col">${n(s("paperDerivContract"))}</th>
            <th scope="col" class="num">${n(s("qty"))}</th>
            <th scope="col" class="num">${n(s("avgCost"))}</th>
            <th scope="col" class="num">${n(s("mark"))}</th>
            <th scope="col" class="num">${n(s("unrealizedPnl"))}</th>
            <th scope="col" class="num">${n(s("paperDerivMarginHold"))}</th>
            <th scope="col" class="num">mult</th>
            <th scope="col" class="num">${n(s("paperDerivMarkSrc"))}</th>
            <th scope="col" class="num">${n(s("paperDerivLastDay"))}</th>
          </tr></thead>
          <tbody>${We(p)}</tbody>
        </table>
      </div>
      ${re(o.trades,"TWD")}
    </div>`}function je(e,t){var p;const r=e.underlying.value,i=e.right.value,l=((t==null?void 0:t.tickers)||[]).find(m=>m.ticker===r),a=(p=l==null?void 0:l.options)==null?void 0:p.paperChain,o=e.strike;if(o.innerHTML="",!a)return;const c=i==="put"?a.puts:a.calls;for(const m of c||[]){const d=document.createElement("option");d.value=String(m.strike),d.textContent=`${m.strike} · ${m.premium}`,d.dataset.premium=String(m.premium),o.appendChild(d)}e.querySelector('[data-field="expiry"]').textContent=`${s("optionsExpiry")}: ${a.expiration||"—"}`,I(e)}function I(e){const t=e.strike.selectedOptions[0],r=t?Number(t.dataset.premium):NaN,i=Number(e.qty.value),l=e.querySelector('[data-field="premium"]'),a=e.querySelector('[data-field="debit"]');if(!y(r)||!Number.isInteger(i)||i<=0){l.textContent="—",a.textContent="—";return}l.textContent=`${s("paperDerivPremium")}: US$${b(r,2)}`;const o=r*j*i;a.textContent=`${s("paperDerivCashImpact")}: US$${b(o,2)} (×${j})`}function He(e,t){var o,c,p,m;const r=e.code.value,i=(o=t==null?void 0:t.contracts)==null?void 0:o[r],l=e.month;if(l.innerHTML="",!i)return;const a=[];(c=i.near)!=null&&c.month&&a.push({...i.near,label:`${i.near.month} (${s("paperDerivNear")})`}),(p=i.next)!=null&&p.month&&i.next.month!==((m=i.near)==null?void 0:m.month)&&a.push({...i.next,label:`${i.next.month} (${s("paperDerivNext")})`});for(const d of a){const v=document.createElement("option");v.value=d.month,v.textContent=d.label,v.dataset.last=String(d.last??""),v.dataset.settle=String(d.settle??""),l.appendChild(v)}Q(e,t)}function Q(e,t){var u,S;const r=e.code.value,i=(u=t==null?void 0:t.contracts)==null?void 0:u[r],l=e.month.selectedOptions[0],a=Number(e.qty.value),o=e.querySelector('[data-field="price"]'),c=e.querySelector('[data-field="margin"]'),p=e.querySelector('[data-field="mult"]');if(!i||!l){o.textContent=c.textContent=p.textContent="—";return}const m=Number(l.dataset.last),d=Number(l.dataset.settle),v=y(m)&&m>0?m:d;o.textContent=`${s("mark")}: ${y(v)?b(v,0):"—"}`,p.textContent=`× NT$${i.multiplierTwdPerPoint}/pt`;const g=(S=i.margin)==null?void 0:S.initial;y(g)&&Number.isInteger(a)&&a>0?c.textContent=`${s("paperDerivMarginHold")}: ${U(g*a,"TWD")}`:c.textContent="—"}function B(e,t,r){const i=e.querySelector("[data-msg]");i&&(i.hidden=!t,i.textContent=t||"",i.classList.toggle("ok",!!r),i.classList.toggle("err",!!t&&!r))}async function se(e,t){if(!e||!(t!=null&&t.books))return;const[r,i,l]=await Promise.all([Ue(),qe(),Me()]),a=ue();pe(a),ee(a,r),te(a,i),A(a);const o=l?structuredClone(l):null;o&&(ee(o,r),te(o,i));const c=me(a,o),p=e.querySelector("#paper-panel-US"),m=e.querySelector("#paper-panel-TW");if(p){let g=p.querySelector('[data-deriv-market="US"]');const u=ie("US",t,c,{optSnap:r,txf:i});g?g.outerHTML=u:p.insertAdjacentHTML("beforeend",u)}if(m){let g=m.querySelector('[data-deriv-market="TW"]');const u=ie("TW",t,c,{optSnap:r,txf:i});g?g.outerHTML=u:m.insertAdjacentHTML("beforeend",u)}const d=e.querySelector('[data-deriv-form="us-opt"]');if(d&&r){const g=()=>je(d,r);d.underlying.addEventListener("change",g),d.right.addEventListener("change",g),d.strike.addEventListener("change",()=>I(d)),d.qty.addEventListener("input",()=>I(d)),g(),d.addEventListener("submit",u=>{var h,T,M,C;u.preventDefault();const S=((h=u.submitter)==null?void 0:h.value)||"buy",f=Oe({paper:t,state:a,optSnap:r,underlying:d.underlying.value,right:d.right.value,strike:Number(d.strike.value),expiry:(C=(M=(T=r.tickers.find(k=>k.ticker===d.underlying.value))==null?void 0:T.options)==null?void 0:M.paperChain)==null?void 0:C.expiration,side:S,contracts:Number(d.qty.value)});if(!f.ok){B(d,f.error||s("paperDerivFail"),!1);return}B(d,s("paperDerivFillOk",{px:b(f.premium,2)}),!0),se(e,t)})}const v=e.querySelector('[data-deriv-form="tw-fut"]');if(v&&i){const g=()=>He(v,i);v.code.addEventListener("change",g),v.month.addEventListener("change",()=>Q(v,i)),v.qty.addEventListener("input",()=>Q(v,i)),g(),v.addEventListener("submit",u=>{var h;u.preventDefault();const S=((h=u.submitter)==null?void 0:h.value)||"buy",f=Ne({paper:t,state:a,txf:i,code:v.code.value,month:v.month.value,side:S,contracts:Number(v.qty.value)});if(!f.ok){B(v,f.error||s("paperDerivFail"),!1);return}B(v,s("paperDerivFillOk",{px:b(f.price,0)}),!0),se(e,t)})}}const Fe={loadState:ue,saveState:A,emptyState:z,freeCash:H,mergeDisplay:me,stripServerOrigin:pe,STORAGE_KEY:R,SERVER_URL:de};export{Fe as _test,se as initPaperDerivatives,Ue as loadOptionsSnapshot,Me as loadServerBook,qe as loadTxfDesk,ie as renderDerivOverlay,Ce as settleCardHtml,ze as signMoneyText,Ne as tradeTwFutures,Oe as tradeUsOption};
