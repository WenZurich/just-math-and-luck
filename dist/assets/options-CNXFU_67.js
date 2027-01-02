import{e,g as k,n as y,t as i}from"./index-CNrQxl7a.js";import{d as it}from"./index-CNrQxl7a.js";const h=t=>typeof t=="number"&&Number.isFinite(t),b=t=>Math.round((t+Number.EPSILON)*100)/100;function L(t,o){const n=[...(Array.isArray(t)?t:[]).filter(a=>a&&h(a.strike)&&a.strike>0&&(h(a.ask)&&a.ask>0||h(a.lastPrice)&&a.lastPrice>0))].sort((a,p)=>Math.abs(a.strike-o)-Math.abs(p.strike-o)||a.strike-p.strike)[0];if(!n)return null;const r=h(n.ask)&&n.ask>0?"ask":"last",c=r==="ask"?n.ask:n.lastPrice;return{contract:n,basis:r,premium:c}}function R(t){const o=t==null?void 0:t.options,s=o==null?void 0:o.paperChain;if(!s||!h(s.underlyingPrice)||s.underlyingPrice<=0||!h(s.multiplier)||s.multiplier<=0||!/^\d{4}-\d{2}-\d{2}$/.test(String(s.expiration||""))||o.expiration&&o.expiration!==s.expiration)return null;const n=s.underlyingPrice,r=s.multiplier,c={ticker:t.ticker||"",spot:n,multiplier:r,expiration:s.expiration};for(const a of["call","put"]){const p=L(a==="call"?s.calls:s.puts,n);if(!p){c[a]=null;continue}const{contract:l,basis:u,premium:m}=p,v=b(m*r);c[a]={symbol:l.contractSymbol||"",strike:l.strike,premium:m,basis:u,cost:v,breakeven:b(a==="call"?l.strike+m:l.strike-m)}}return!c.call&&!c.put?null:(c.scenarios=[-20,-10,0,10,20].map(a=>{const p=b(n*(1+a/100)),l={pct:a,price:p};for(const u of["call","put"]){const m=c[u];if(!m){l[u]=null;continue}const v=Math.max(0,u==="call"?p-m.strike:m.strike-p);l[u]=b(b(v*r)-m.cost)}return l}),c)}const T={"zh-Hant":{title:"新手入門：買權和賣權有什麼不同？",lead:t=>"買權（Call）期待上漲，賣權（Put）期待下跌。"+(t?"點開看看 "+t+" 的實際合約例子。":"點開看白話說明。"),intro:"買選擇權是先付一筆費用（權利金），換取在到期日前依約定價格買進或賣出股票的權利。買方可以不使用這個權利；到期後權利就結束。",call:"買進買權（Call）",put:"買進賣權（Put）",callDesc:"約定以固定價格買進股票。到期時股價要漲得夠多，扣掉權利金後才會賺錢。",putDesc:"約定以固定價格賣出股票。到期時股價要跌得夠多，扣掉權利金後才會賺錢。",strike:"約定價格（履約價）",cost:"買一口要付",be:"到期時不賺不賠的股價",loss:"最多虧損",impossible:"即使股價跌到 0 也無法回本",ask:"賣方報價",last:"最近成交價",basis:(t,o,s,n)=>t+" 快照股價 "+o+"。以下假設分別買一口買權或一口賣權，持有到 "+s+" 到期；這組資料一口以 "+n+" 股計算。",caption:"假設到期股價的損益比較",scenario:"假設到期股價",flat:"不變",tableNote:"上表的漲跌幅度只是教學假設，不是預測。到期時，買權的每股價值＝股價減履約價，賣權＝履約價減股價；算出來小於 0 就當作 0。再乘上每口股數、扣掉買進成本，就是表中的損益。",lesson:"方向看對了，也可能虧錢：漲跌幅度不夠大，就賺不回已付的權利金。買權到期不賺不賠價＝履約價＋每股權利金；賣權＝履約價－每股權利金。",note:"到期前轉賣的價格會受到剩餘時間和市場波動影響，與到期時不同。這裡只談買方；如果你是賣出選擇權給別人的一方，風險不同，損失可能遠大於收到的權利金。調整後合約的股數可能不同，實際交易前請核對合約規格。",source:"報價來源：Yahoo Finance 選擇權快照；優先採用買方買進時參考的賣方報價（Ask），沒有賣方報價時改用最近成交價。未計手續費與稅金。僅供教學，不是投資建議。",contract:"合約"},"zh-Hans":{title:"新手入门：看涨期权和看跌期权有什么不同？",lead:t=>"看涨期权（Call）期待上涨，看跌期权（Put）期待下跌。"+(t?"展开看看 "+t+" 的实际合约例子。":"展开看通俗说明。"),intro:"买入期权是先付一笔费用（权利金），换取在到期日前按约定价格买入或卖出股票的权利。买方可以不使用这个权利；到期后权利就结束。",call:"买入看涨期权（Call）",put:"买入看跌期权（Put）",callDesc:"约定以固定价格买入股票。到期时股价要涨得够多，扣掉权利金后才会赚钱。",putDesc:"约定以固定价格卖出股票。到期时股价要跌得够多，扣掉权利金后才会赚钱。",strike:"约定价格（行权价）",cost:"买一张要付",be:"到期时不赚不亏的股价",loss:"最多亏损",impossible:"即使股价跌到 0 也无法回本",ask:"卖方报价",last:"最近成交价",basis:(t,o,s,n)=>t+" 快照股价 "+o+"。以下假设分别买一张看涨期权或一张看跌期权，持有到 "+s+" 到期；这组数据一张按 "+n+" 股计算。",caption:"假设到期股价的盈亏比较",scenario:"假设到期股价",flat:"不变",tableNote:"上表的涨跌幅度只是教学假设，不是预测。到期时，看涨期权的每股价值＝股价减行权价，看跌期权＝行权价减股价；算出来小于 0 就当作 0。再乘上每张股数、扣掉买入成本，就是表中的盈亏。",lesson:"方向看对了，也可能亏钱：涨跌幅度不够大，就赚不回已付的权利金。看涨期权到期盈亏平衡价＝行权价＋每股权利金；看跌期权＝行权价－每股权利金。",note:"到期前转卖的价格会受到剩余时间和市场波动影响，与到期时不同。这里只谈买方；如果你是卖出期权给别人的一方，风险不同，损失可能远大于收到的权利金。调整后合约的股数可能不同，实际交易前请核对合约规格。",source:"报价来源：Yahoo Finance 期权快照；优先采用买方买入时参考的卖方报价（Ask），没有卖方报价时改用最近成交价。未计手续费与税费。仅供教学，不是投资建议。",contract:"合约"},en:{title:"Beginner guide: what is the difference between calls and puts?",lead:t=>"Calls benefit when prices rise; puts benefit when prices fall."+(t?" Open to see an example using "+t+" contracts.":" Open for a plain-language explanation."),intro:"Buying an option means paying a fee (the premium) for the right to buy or sell shares at an agreed price before expiration. The buyer does not have to use this right, and it ends at expiration.",call:"Buy a call",put:"Buy a put",callDesc:"The right to buy shares at a fixed price. At expiration, the stock must rise enough to cover the premium before you make a profit.",putDesc:"The right to sell shares at a fixed price. At expiration, the stock must fall enough to cover the premium before you make a profit.",strike:"Agreed price (strike)",cost:"Cost of one contract",be:"Break-even stock price at expiration",loss:"Maximum loss",impossible:"Cannot break even, even if the stock falls to 0",ask:"ask",last:"last trade",basis:(t,o,s,n)=>t+" stock price in this snapshot: "+o+". Each example below assumes buying one call or one put separately and holding it until expiration on "+s+". This data uses "+n+" shares per contract.",caption:"Profit or loss at hypothetical expiration prices",scenario:"Hypothetical price at expiration",flat:"unchanged",tableNote:"The price changes above are teaching examples, not forecasts. At expiration, a call is worth the stock price minus the strike per share; a put is worth the strike minus the stock price. If that is below zero, the value is zero. Multiply by the shares per contract and subtract the purchase cost to get the profit or loss.",lesson:"You can lose money even if you guess the direction correctly: a small move may not cover the premium. At expiration, call break-even = strike + premium per share; put break-even = strike − premium per share.",note:"The price for selling an option before expiration also depends on time remaining and market volatility. This guide covers buyers only. Selling (writing) options carries different risks, and losses can be much larger than the premium received. Adjusted contracts may cover a different number of shares; check the contract specifications before trading.",source:"Prices: Yahoo Finance options snapshot. Uses the ask price a buyer would see; if there is no ask, uses the last trade. Excludes fees and taxes. For education only, not investment advice.",contract:"Contract"},ja:{title:"初心者ガイド：コールとプットの違い",lead:t=>"コールは株価の上昇、プットは株価の下落を見込む取引です。"+(t?"開いて "+t+" の契約を使った例を見る。":"開いて説明を見る。"),intro:"オプションの買いは、先に代金（プレミアム）を支払い、満期までに決められた価格で株を買う、または売る権利を得る取引です。買い手は権利を使わなくてもよく、満期を過ぎると権利はなくなります。",call:"コールを買う",put:"プットを買う",callDesc:"決められた価格で株を買う権利です。満期時に株価が十分に上がり、プレミアムを上回れば利益になります。",putDesc:"決められた価格で株を売る権利です。満期時に株価が十分に下がり、プレミアムを上回れば利益になります。",strike:"決められた価格（権利行使価格）",cost:"1枚の購入代金",be:"満期時の損益分岐株価",loss:"最大損失",impossible:"株価が0になっても回収できません",ask:"売り気配",last:"最終取引価格",basis:(t,o,s,n)=>t+" の記録時点の株価は "+o+" です。コールまたはプットを別々に1枚買い、"+s+" の満期まで保有すると仮定します。このデータでは1枚を "+n+" 株として計算します。",caption:"満期時の仮定株価ごとの損益",scenario:"満期時の仮定株価",flat:"変化なし",tableNote:"上の変動率は説明のための仮定であり、予測ではありません。満期時の1株あたりの価値は、コールが株価－権利行使価格、プットが権利行使価格－株価です。0未満なら0になります。1枚の株数を掛け、購入代金を引いたものが表の損益です。",lesson:"方向を当てても損をすることがあります。値動きが小さいと、支払ったプレミアムを回収できません。満期時の損益分岐点は、コールが権利行使価格＋1株あたりのプレミアム、プットが権利行使価格－1株あたりのプレミアムです。",note:"満期前に売却する際の価格は、残り時間や市場の変動にも左右されます。ここでは買い手のみを説明しています。オプションを売る側のリスクは異なり、損失が受け取ったプレミアムを大きく上回ることがあります。調整後の契約では株数が異なる場合があるため、取引前に契約内容を確認してください。",source:"価格：Yahoo Finance のオプション記録。買い手が購入する際の売り気配（Ask）を優先し、売り気配がない場合は最終取引価格を使います。手数料・税金は含みません。学習用であり、投資助言ではありません。",contract:"契約"}};function F(t,o=!1){if(!t)return"";const s=T[k()]||T["zh-Hant"],n=R(t),r=(l,u=2)=>"$"+Number(l).toLocaleString(y(),{minimumFractionDigits:2,maximumFractionDigits:u}),c=l=>l==null?"—":l>0?"+"+r(l):l<0?"−"+r(-l):r(0),a=l=>l>0?"is-gain":l<0?"is-loss":"",p=l=>{const u=n==null?void 0:n[l];return'<div class="uo-basics-card"><h4>'+e(s[l])+"</h4><p>"+e(s[l+"Desc"])+"</p>"+(u?"<dl><div><dt>"+e(s.strike)+"</dt><dd>"+r(u.strike,4)+"</dd></div><div><dt>"+e(s.cost)+"</dt><dd><strong>"+r(u.cost)+"</strong><small>"+r(u.premium,4)+(k()==="en"?" (":"（")+e(s[u.basis])+(k()==="en"?") × ":"）× ")+n.multiplier+"</small></dd></div><div><dt>"+e(s.be)+"</dt><dd>"+(u.breakeven<0?e(s.impossible):r(u.breakeven,4))+"</dd></div><div><dt>"+e(s.loss)+"</dt><dd>"+r(u.cost)+'</dd></div></dl><p class="uo-basics-symbol">'+e(s.contract)+" "+e(u.symbol)+"</p>":"")+"</div>"};return'<details class="uo-basics"'+(o?" open":"")+'><summary><span class="uo-basics-title">'+e(s.title)+'</span><span class="uo-basics-lead">'+e(s.lead(n?n.ticker:""))+'</span></summary><div class="uo-basics-body"><p>'+e(s.intro)+"</p>"+(n?"<p>"+e(s.basis(n.ticker,r(n.spot,4),n.expiration,n.multiplier))+"</p>":"")+'<div class="uo-basics-cards">'+p("call")+p("put")+"</div>"+(n?'<table class="uo-basics-table"><caption>'+e(s.caption)+'</caption><thead><tr><th scope="col">'+e(s.scenario)+'</th><th scope="col">'+e(s.call)+'</th><th scope="col">'+e(s.put)+"</th></tr></thead><tbody>"+n.scenarios.map(l=>'<tr data-uo-scenario="'+l.pct+'"><th scope="row">'+r(l.price,4)+"<small>"+(l.pct===0?e(s.flat):(l.pct>0?"+":"−")+Math.abs(l.pct)+"%")+'</small></th><td class="'+a(l.call)+'">'+c(l.call)+'</td><td class="'+a(l.put)+'">'+c(l.put)+"</td></tr>").join("")+"</tbody></table><p>"+e(s.tableNote)+'</p><p class="uo-basics-lesson">'+e(s.lesson)+'</p><p class="uo-basics-source">'+e(s.source)+"</p>":"")+'<p class="uo-basics-source">'+e(s.note)+"</p></div></details>"}const O="./data/us-options-snapshot.json",q="book-mcmillan-options-handbook",A={"covered-call":["optionsSetupCoveredCall","optionsSetupCoveredCallBody","optionsSetupCoveredCallWarn"],"protective-put":["optionsSetupProtectivePut","optionsSetupProtectivePutBody","optionsSetupProtectivePutWarn"],"vertical-spread":["optionsSetupVertical","optionsSetupVerticalBody","optionsSetupVerticalWarn"],"calendar-diagonal":["optionsSetupCalendar","optionsSetupCalendarBody","optionsSetupCalendarWarn"],"straddle-strangle":["optionsSetupStraddle","optionsSetupStraddleBody","optionsSetupStraddleWarn"],butterfly:["optionsSetupButterfly","optionsSetupButterflyBody","optionsSetupButterflyWarn"]};function H(t,o){if(!t||typeof t!="object")return o;const s=k();return t[s]||t["zh-Hant"]||t.en||o}function w(t){return t&&H(t.titleLocalized,t.title)||""}function I(t){if(!t)return[];const o=t.plainTakeawaysLocalized;if(o&&typeof o=="object"){const s=k(),n=o[s]||o["zh-Hant"]||o.en;if(Array.isArray(n)&&n.length)return n}return Array.isArray(t.plainTakeaways)?t.plainTakeaways:[]}function M(t){try{return new Date(t).toLocaleString(y(),{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+i("taipei")}catch{return t||"—"}}function f(t,o=2){return t==null||Number.isNaN(t)?null:Number(t).toLocaleString(y(),{minimumFractionDigits:o,maximumFractionDigits:o})}function E(t,o=1){return t==null||Number.isNaN(t)?null:`${(t*100).toFixed(o)}%`}function P(t){return t==null||Number.isNaN(t)?null:`${(t*100).toFixed(1)}%`}function d(t,o=""){return t==null||t===""?"—":`<span class="uo-val">${e(String(t))}${o?e(o):""}</span>`}function g(t){return t==="pass"?i("optionsGatePass"):t==="watch"?i("optionsGateWatch"):t==="fail"?i("optionsGateFail"):i("optionsGateIncomplete")}function S(t){return t==="pass"?"uo-gate-pass":t==="watch"?"uo-gate-watch":t==="fail"?"uo-gate-fail":"uo-gate-incomplete"}function V(t){if(!t||t.incomplete||t.label==null)return i("optionsDataMissing");const o=Number(t.pct),s=t.pct!=null&&Number.isFinite(o),n=s?Math.abs(o).toFixed(2).replace(/\.?0+$/,""):"—";if(t.label==="up")return i("optionsTrendUp",{pct:n});if(t.label==="down")return i("optionsTrendDown",{pct:n});const r=s?`${o>0?"+":o<0?"−":""}${n}`:"—";return i("optionsTrendFlat",{pct:r})}function x(t){const o=/^(\d{4})-(\d{2})-\d{2}/.exec(String(t||""));return o?`${o[1]}/${Number(o[2])}`:null}function j(t){return t==="sec-companyfacts"?i("optionsSrcSec"):t==="yahoo-timeseries-operating-revenue"?i("optionsSrcYahooOpRev"):t==="yahoo-timeseries"?i("optionsSrcYahoo"):null}function _(t){if(!t||t.incomplete)return"";const o=x(t.latestQuarter),s=x(t.yearAgoQuarter);if(!o||!s)return"";const n=j(t.source);return i(n?"optionsTrendBasis":"optionsTrendBasisNoSrc",{q:o,prev:s,src:n||""})}function $(t){const o=_(t);return`${d(V(t))}${o?`<span class="uo-basis">${e(o)}</span>`:""}`}function Y(t){const o=new Date(t);return!t||Number.isNaN(o.getTime())?null:new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York"}).format(o)}function B(t,o){var a;const s=t==null?void 0:t.earningsEvent,n=(a=t==null?void 0:t.options)==null?void 0:a.expiration,r=/^\d{4}-\d{2}-\d{2}$/;if(!s||!r.test(String(s.date||""))||!r.test(String(n||"")))return null;const c=Y(o);return c&&s.date<c?null:{kind:s.date<=n?"before":"after",date:s.date,expiry:n,isEstimate:s.isEstimate===!0}}function z(t,o){const s=B(t,o);if(!s)return"";const n={ticker:t.ticker||"",date:s.date,expiry:s.expiry,est:s.isEstimate?i("optionsEarnEst"):""},r=s.kind==="before";return`
    <div class="uo-earn ${r?"uo-earn-before":"uo-earn-after"}" role="note">
      <p class="uo-earn-title">${e(i(r?"optionsEarnTitleBefore":"optionsEarnTitleAfter"))}</p>
      <p class="uo-earn-body">${e(i(r?"optionsEarnBefore":"optionsEarnAfter",n))}</p>
      <p class="uo-earn-src">${e(i("optionsEarnSrc"))}</p>
    </div>`}function G(t){return t==null?null:t>1.2?i("optionsSkewPutHeavy"):t<.8?i("optionsSkewCallHeavy"):i("optionsSkewBalanced")}function D(t){return t==="iv_rich"?i("optionsRegimeIvRich"):t==="iv_cheap"?i("optionsRegimeIvCheap"):t==="iv_fair"?i("optionsRegimeIvFair"):t==="iv_only"?i("optionsRegimeIvOnly"):"—"}function Q(t){return t!=null&&t.primaryBook?t.primaryBook:null}function W(t){const o=Q(t),s=w(o)||i("optionsBookFallbackTitle"),n=I(o),r=n.length?`<ul class="uo-takeaways">${n.map(c=>`<li>${e(c)}</li>`).join("")}</ul>`:`<p class="uo-muted">${e(i("researchNoTakeaways"))}</p>`;return`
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
        <span class="uo-muted">· ${e(q)}</span>
      </p>
    </details>`}function U(t){const o=t.fundamentals||{},s=t.quality||{},n=o.trailingPE??o.forwardPE,r=o.trailingPE!=null?"":o.forwardPE!=null?` <span class="uo-hint">(${e(i("optionsForwardPe"))})</span>`:"";return`
    <tr data-uo-ticker="${e(t.ticker)}" class="uo-q-row">
      <td>
        <button type="button" class="uo-ticker-btn" data-uo-select="${e(t.ticker)}">
          <span class="uo-ticker">${e(t.ticker)}</span>
          <span class="uo-name">${e(t.name||"")}</span>
        </button>
      </td>
      <td class="num">${d(f(n,1))}${r}</td>
      <td class="num">${d(f(o.priceToBook,2))}</td>
      <td class="num">${d(f(o.debtToEquity,1))}</td>
      <td class="num">${d(E(o.roe))}</td>
      <td>${$(o.revenueTrend)}</td>
      <td>${$(o.earningsTrend)}</td>
      <td><span class="uo-gate ${S(s.gate)}">${e(g(s.gate))}</span></td>
    </tr>`}function K(t){return t.map(o=>{const s=o.fundamentals||{},n=o.quality||{},r=s.trailingPE??s.forwardPE;return`
      <article class="uo-q-card" data-uo-ticker="${e(o.ticker)}">
        <button type="button" class="uo-ticker-btn" data-uo-select="${e(o.ticker)}">
          <span class="uo-ticker">${e(o.ticker)}</span>
          <span class="uo-name">${e(o.name||"")}</span>
        </button>
        <div class="uo-metrics">
          <div><span class="m-l">${e(i("optionsPe"))}</span> ${d(f(r,1))}</div>
          <div><span class="m-l">${e(i("optionsPb"))}</span> ${d(f(s.priceToBook,2))}</div>
          <div><span class="m-l">${e(i("optionsDebt"))}</span> ${d(f(s.debtToEquity,1))}</div>
          <div><span class="m-l">${e(i("optionsRoe"))}</span> ${d(E(s.roe))}</div>
          <div class="uo-m-trend"><span class="m-l">${e(i("optionsRevTrend"))}</span> ${$(s.revenueTrend)}</div>
          <div class="uo-m-trend"><span class="m-l">${e(i("optionsEarnTrend"))}</span> ${$(s.earningsTrend)}</div>
        </div>
        <span class="uo-gate ${S(n.gate)}">${e(g(n.gate))}</span>
      </article>`}).join("")}function Z(){return`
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
    </details>`}function J(t){var c;const o=(t.setups||[]).filter(a=>A[a.id]);if(!o.length)return`<p class="uo-muted">${e(i("optionsNoSetups"))}</p>`;const s=o.filter(a=>a.volAligned).length,n=(c=o.find(a=>a.volRegime))==null?void 0:c.volRegime,r=i("optionsSetupsSummary",{ticker:t.ticker||"",regime:D(n),n:s,total:o.length});return`<p class="uo-setups-summary" role="note">${e(r)}</p>
  <div class="uo-setups">
    ${o.map(a=>{const[p,l,u]=A[a.id],m=a.volAligned?`<span class="uo-fit uo-fit-yes">${e(i("optionsSetupFitYes"))}</span>`:`<span class="uo-fit uo-fit-no">${e(i("optionsSetupFitNo"))}</span>`;return`
        <article class="uo-setup${a.volAligned?" is-aligned":""}">
          <div class="uo-setup-head"><h4>${e(i(p))}</h4>${m}</div>
          <p>${e(i(l))}</p>
          <p class="uo-risk-shape"><span class="uo-risk-k">${e(i("optionsRiskShape"))}</span>${e(i(u))}</p>
        </article>`}).join("")}
  </div>`}function X(t,o){var l,u;if(!t)return`<p class="uo-muted">${e(i("optionsPickTicker"))}</p>`;const s=t.options,n=t.blockers||[];if(!s)return`
      <div class="uo-blocker" role="status">
        <p><strong>${e(i("optionsChainBlocked"))}</strong></p>
        <p>${e(n.join(" · ")||i("optionsDataMissing"))}</p>
      </div>`;const r=G(s.putCallVolumeRatio),c=s.atmIv==null,a=s.historicalVol==null,p=c?"unknown":a?"iv_only":s.ivHvRatio>=1.25?"iv_rich":s.ivHvRatio<=.8?"iv_cheap":"iv_fair";return`
    <div class="uo-opt-head">
      <div>
        <div class="uo-ticker">${e(t.ticker)}</div>
        <div class="uo-name">${e(t.name||"")}</div>
      </div>
      <span class="uo-gate ${S((l=t.quality)==null?void 0:l.gate)}">${e(g((u=t.quality)==null?void 0:u.gate))}</span>
    </div>
    <p class="uo-opt-note">${e(i("optionsMcmillanFirst"))}</p>
    <div class="uo-opt-grid">
      <div class="uo-opt-metric">
        <div class="m-l">${e(i("optionsAtmIv"))}</div>
        <div class="m-v">${d(c?null:P(s.atmIv))}</div>
        <div class="uo-muted">${e(i("optionsExpiry"))}: ${e(s.expiration||"—")}</div>
      </div>
      <div class="uo-opt-metric">
        <div class="m-l">${e(i("optionsHv"))}</div>
        <div class="m-v">${d(a?null:P(s.historicalVol))}</div>
        <div class="uo-muted">${e(i("optionsIvHv"))}: ${s.ivHvRatio!=null?d(f(s.ivHvRatio,2)+"×"):d(null)}</div>
      </div>
      <div class="uo-opt-metric">
        <div class="m-l">${e(i("optionsVolRegime"))}</div>
        <div class="m-v">${e(D(p))}</div>
        <div class="uo-muted">${r?e(r):""}</div>
      </div>
      <div class="uo-opt-metric">
        <div class="m-l">${e(i("optionsCallPutVol"))}</div>
        <div class="m-v">${d(f(s.callVolume,0))} / ${d(f(s.putVolume,0))}</div>
        <div class="uo-muted">${e(i("optionsAtmStrike"))}: ${d(f(s.atmStrikeCall??s.atmStrikePut,1))}</div>
      </div>
    </div>
    ${z(t,o)}
    ${(()=>{const m=n.filter(C=>!/atmIv|options fields incomplete/i.test(String(C))||s.historicalVol==null&&!(s.callVolume||s.putVolume)),v=m.length?m:[];return v.length?`<p class="uo-warn">${e(i("optionsPartialBlocker"))}: ${e(v.join(" · "))}</p>`:""})()}
    <h4 class="uo-h">${e(i("optionsEduSetups"))}</h4>
    <p class="uo-panel-lead">${e(i("optionsEduSetupsLead"))}</p>
    ${J(t)}
    <p class="uo-disclaimer" role="note">${e(i("optionsDisclaimer"))}</p>
    ${Z()}
  `}function N(t,o,s){const n=Array.isArray(o==null?void 0:o.tickers)?o.tickers:[],r=n.find(a=>a.ticker===s.ticker)||n[0]||null;r&&(s.ticker=r.ticker),t.innerHTML=`
    ${W(o)}
    <p class="uo-meta">${e(i("dataAsOf"))} ${e(M(o==null?void 0:o.asOf))} · ${e(i("optionsUsOnly"))}</p>
        <div class="uo-panels">
      <section class="uo-panel uo-panel-opt" aria-label="${e(i("optionsViewTitle"))}">
        <h3 class="uo-panel-title">${e(i("optionsViewTitle"))}</h3>
        <p class="uo-panel-lead">${e(i("optionsViewLead"))}</p>
        <div class="uo-ticker-chips" role="tablist" aria-label="${e(i("ticker"))}">
          ${n.map(a=>{var p;return`
            <button type="button" class="uo-chip${a.ticker===s.ticker?" is-active":""}" data-uo-select="${e(a.ticker)}" role="tab" aria-selected="${a.ticker===s.ticker?"true":"false"}">${e(a.ticker)}${((p=B(a,o==null?void 0:o.asOf))==null?void 0:p.kind)==="before"?`<span class="uo-chip-earn" aria-hidden="true">${e(i("optionsEarnChip"))}</span><span class="uo-sr-only">${e(i("optionsEarnChipSr"))}</span>`:""}</button>`}).join("")}
        </div>
        ${F(r,s.basicsOpen===!0)}
        <div class="uo-detail" id="uo-detail">
          ${X(r,o==null?void 0:o.asOf)}
        </div>
      </section>
      <section class="uo-panel" aria-label="${e(i("optionsQualityTitle"))}">
        <h3 class="uo-panel-title">${e(i("optionsQualityTitle"))}</h3>
        <p class="uo-panel-lead">${e(i("optionsQualityLead"))}</p>
        <div class="table-wrap uo-table-wrap">
          <table class="stock-table uo-table">
            <thead>
              <tr>
                <th scope="col">${e(i("ticker"))}</th>
                <th scope="col">${e(i("optionsPe"))}</th>
                <th scope="col">${e(i("optionsPb"))}</th>
                <th scope="col">${e(i("optionsDebt"))}</th>
                <th scope="col">${e(i("optionsRoe"))}</th>
                <th scope="col">${e(i("optionsRevTrend"))}</th>
                <th scope="col">${e(i("optionsEarnTrend"))}</th>
                <th scope="col">${e(i("optionsGate"))}</th>
              </tr>
            </thead>
            <tbody>
              ${n.length?n.map(U).join(""):`<tr><td colspan="8">${e(i("optionsEmpty"))}</td></tr>`}
            </tbody>
          </table>
        </div>
        <div class="uo-mobile">${n.length?K(n):`<p class="uo-muted">${e(i("optionsEmpty"))}</p>`}</div>
      </section>
    </div>
  `;const c=t.querySelector(".uo-basics");c==null||c.addEventListener("toggle",()=>{t.querySelector(".uo-basics")===c&&(s.basicsOpen=c.open)}),t.querySelectorAll("[data-uo-select]").forEach(a=>{a.addEventListener("click",()=>{c&&(s.basicsOpen=c.open),s.ticker=a.getAttribute("data-uo-select");const p=a.classList.contains("uo-chip")?"uo-chip":a.closest(".uo-mobile")?"uo-mobile-btn":"uo-table-btn";N(t,o,s);const l=p==="uo-chip"?t.querySelectorAll(".uo-chip"):p==="uo-mobile-btn"?t.querySelectorAll(".uo-mobile [data-uo-select]"):t.querySelectorAll(".uo-table [data-uo-select]"),u=Array.from(l).find(m=>m.getAttribute("data-uo-select")===s.ticker);u&&typeof u.focus=="function"&&u.focus({preventScroll:!0})})}),t.querySelectorAll("[data-uo-ticker]").forEach(a=>{a.classList.toggle("is-selected",a.getAttribute("data-uo-ticker")===s.ticker)})}async function et(t="#uo-root"){var s,n;const o=typeof t=="string"?document.querySelector(t):t;if(!o)return{ok:!1};try{const r=await fetch(O);if(!r.ok)throw new Error(`HTTP ${r.status}`);const c=await r.json(),a={ticker:((n=(s=c==null?void 0:c.tickers)==null?void 0:s[0])==null?void 0:n.ticker)||null};return N(o,c,a),{ok:!0,data:c}}catch(r){return o.innerHTML=`
      <div class="uo-blocker" role="alert">
        <p>${e(i("optionsLoadError",{msg:r.message||String(r)}))}</p>
      </div>`,{ok:!1,error:r}}}export{B as earningsVsExpiry,et as initOptions,x as quarterEndLabel,z as renderEarningsNote,it as renderOptionsSection,_ as trendBasisLine,V as trendLabel};
