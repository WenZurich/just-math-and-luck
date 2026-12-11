import{e,t as n}from"./index-CaekkzjS.js";const w="./data/zhang-junan-posts.json",c=25,A="https://et220870.blogspot.com/",L="https://www.pttweb.cc/user/et220870";let f=null,m=null,p=c,y="",o="all",u="all";async function B(){return f||m||(m=(async()=>{const a=await fetch(w,{cache:"no-cache"});if(!a.ok)throw new Error(`HTTP ${a.status}`);return f=await a.json(),f})().catch(a=>{throw m=null,a}),m)}function O(a){if(!a)return"";try{const t=new Date(a);return Number.isNaN(t.getTime())?a:new Intl.DateTimeFormat(void 0,{timeZone:"Asia/Taipei",year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(t)}catch{return a}}function E(a){if(!a)return"";try{const t=new Date(a);return Number.isNaN(t.getTime())?String(a).slice(0,10):new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).format(t)}catch{return String(a).slice(0,10)}}function P(a){return(a==null?void 0:a.analysisQuality)==="analyzed"&&Array.isArray(a.analysis)&&a.analysis.length>0}function C(a,t){const r=new Set;for(const s of a)t!=="all"&&s.source!==t||s.series&&r.add(s.series);return["all",...[...r].sort((s,d)=>s.localeCompare(d,"zh-Hant"))]}function F(a){const t=(a==null?void 0:a.posts)||[],r=y.trim().toLowerCase();return t.filter(s=>o!=="all"&&s.source!==o||u!=="all"&&s.series!==u?!1:r?[s.title,s.series,s.board,s.source,...s.analysis||[],s.commentSummary||""].filter(Boolean).join(`
`).toLowerCase().includes(r):!0)}function D(a){const t=P(a),r=E(a.publishedAt),s=r?`<time class="zj-ep-date" datetime="${e(a.publishedAt||r)}">${e(r)}</time>`:"",d=t?`<span class="zj-ep-badge zj-ep-badge-analyzed">${e(n("zhangJunanBadgeAnalyzed"))}</span>`:`<span class="zj-ep-badge zj-ep-badge-title">${e(n("zhangJunanBadgeTitleOnly"))}</span>`,z=a.source==="blog"?`<span class="zj-ep-badge">${e(n("zhangJunanSourceBlog"))}</span>`:`<span class="zj-ep-badge">${e(n("zhangJunanSourcePtt"))}</span>`,h=a.source==="ptt"&&a.board?`<span class="zj-ep-board">[${e(a.board)}]</span>`:"",j=a.series?`<span class="zj-ep-badge">${e(a.series)}</span>`:"";let i="";i+=`<p class="zj-ep-kicker zj-ep-kicker-stock">${e(t?n("zhangJunanStockAnalysis"):n("zhangJunanKeyPoints"))}</p>`;const $=(a.analysis||[]).filter(Boolean);$.length?i+=`<ul class="zj-ep-points${t?" zj-ep-stock":""}">${$.map(b=>`<li>${e(b)}</li>`).join("")}</ul>`:i+=`<p class="zj-ep-empty">${e(n("zhangJunanNotesThin"))}</p>`,t||(i+=`<p class="zj-ep-source-note">${e(n("zhangJunanTitleOnlyNote"))}</p>`),a.commentSummary&&(i+=`<div class="zj-ep-comments"><div class="zj-ep-comments-label">${e(n("zhangJunanCommentSummary"))}</div><div>${e(a.commentSummary)}</div></div>`);const v=a.source==="blog"?n("zhangJunanOpenBlog"):n("zhangJunanOpenPtt"),J=a.url?`<a class="zj-ep-link" href="${e(a.url)}" target="_blank" rel="noopener noreferrer">${e(v)}</a>`:"";return`
    <article class="zj-ep${t?" zj-ep-listened":" zj-ep-rss-only"}" data-id="${e(a.id)}" data-quality="${e(t?"analyzed":"title-only")}">
      <header class="zj-ep-head">
        <div class="zj-ep-meta">${z}${j}${d}${s}</div>
        <h4 class="zj-ep-title">${h}${e(a.title||n("zhangJunanUntitled"))}</h4>
      </header>
      <div class="zj-ep-body">
        ${i}
        <div class="zj-ep-actions">${J}</div>
      </div>
    </article>`}function g(a,t,{error:r}={}){var k;if(r){a.innerHTML=`
      <div class="zj-error" role="alert">
        <p>${e(n("zhangJunanLoadError",{msg:String(r.message||r)}))}</p>
        <a class="pc-link pc-link-ext" href="${A}" target="_blank" rel="noopener noreferrer">${e(n("zhangJunanOpenBlog"))}</a>
      </div>`;return}const s=F(t),d=(t.posts||[]).length,z=s.slice(0,p),h=Math.max(0,s.length-z.length),j=O(t.asOf),i=t.counts||{},$=C(t.posts||[],o),v=[{id:"all",label:n("zhangJunanFilterAll")},{id:"blog",label:n("zhangJunanFilterBlog")},{id:"ptt",label:n("zhangJunanFilterPtt")}].map(l=>`<button type="button" class="zj-subtab${o===l.id?" is-active":""}" aria-pressed="${o===l.id}" data-zj-source="${l.id}">${e(l.label)}</button>`).join(""),J=$.map(l=>{const T=l==="all"?n("zhangJunanFilterSeriesAll"):l;return`<button type="button" class="zj-series-tab${u===l?" is-active":""}" aria-pressed="${u===l}" data-zj-series="${e(l)}">${e(T)}</button>`}).join("");a.innerHTML=`
    <div class="zj-toolbar">
      <div class="zj-toolbar-stats" aria-live="polite">
        <span class="zj-stat">${e(n("zhangJunanPostCount",{n:String(d)}))}</span>
        ${i.analyzed?`<span class="zj-stat zj-stat-listened">${e(n("zhangJunanAnalyzedCount",{n:String(i.analyzed)}))}</span>`:""}
        ${i.titleOnly?`<span class="zj-stat-muted">${e(n("zhangJunanTitleOnlyCount",{n:String(i.titleOnly)}))}</span>`:""}
        ${j?`<span class="zj-asof">${e(n("zhangJunanAsOf",{date:j}))}</span>`:""}
      </div>
      <label class="zj-search">
        <span class="zj-search-label">${e(n("zhangJunanSearchLabel"))}</span>
        <input type="search" class="zj-search-input" data-zj-search
          placeholder="${e(n("zhangJunanSearchPlaceholder"))}"
          value="${e(y)}" autocomplete="off" />
      </label>
    </div>

    <div class="zj-subtabs" role="group" aria-label="${e(n("zhangJunanSourceFilters"))}">${v}</div>
    <div class="zj-series-tabs" role="group" aria-label="${e(n("zhangJunanSeriesFilters"))}">${J}</div>

    <p class="zj-source-line">
      ${e(n("zhangJunanSourceLine"))}
      <a class="pc-link pc-link-ext" href="${A}" target="_blank" rel="noopener noreferrer">Blogspot</a>
      ·
      <a class="pc-link pc-link-ext" href="${L}" target="_blank" rel="noopener noreferrer">PTT ${e(((k=t.person)==null?void 0:k.pttId)||"et220870")}</a>
    </p>

    <div class="zj-list">
      ${z.length?z.map(D).join(""):`<p class="zj-empty">${e(n("zhangJunanNoResults"))}</p>`}
    </div>

    <div class="zj-pager">
      ${h>0?`<button type="button" class="zj-load-more" data-zj-more>
              ${e(n("zhangJunanLoadMore",{n:String(Math.min(c,h)),left:String(h)}))}
            </button>`:s.length?`<p class="zj-pager-done">${e(n("zhangJunanShowingAll",{n:String(s.length)}))}</p>`:""}
    </div>`;const b=a.querySelector("[data-zj-search]");if(b){let l=null;b.addEventListener("input",()=>{clearTimeout(l),l=setTimeout(()=>{y=b.value||"",p=c,g(a,t)},180)})}a.querySelectorAll("[data-zj-source]").forEach(l=>{l.addEventListener("click",()=>{o=l.getAttribute("data-zj-source")||"all",u="all",p=c,g(a,t)})}),a.querySelectorAll("[data-zj-series]").forEach(l=>{l.addEventListener("click",()=>{u=l.getAttribute("data-zj-series")||"all",p=c,g(a,t)})});const S=a.querySelector("[data-zj-more]");S&&S.addEventListener("click",()=>{p+=c,g(a,t)})}function N(){return`
    <article class="pc-card pc-card-zhang-junan" id="podcast-zhang-junan" data-podcast="zhang-junan">
      <header class="pc-card-head pc-card-head-zhang-junan">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-library">${e(n("zhangJunanLibraryBadge"))}</span>
          <span class="pc-card-badge pc-badge-tw">${e(n("podcastsZhangJunanMarket"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${e(n("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${e(n("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${e(n("podcastsZhangJunanTitle"))}</h3>
        <p class="pc-card-blurb">${e(n("podcastsZhangJunanLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="zj-disclaimer" role="note">${e(n("zhangJunanDisclaimer"))}</p>
        <div id="zj-root" class="zj-root" aria-busy="true">
          <p class="zj-loading">${e(n("zhangJunanLoading"))}</p>
        </div>
      </div>
    </article>`}function _(){return N()}async function q(a="#zj-root"){var r;const t=typeof a=="string"?document.querySelector(a):a;if(!t)return{ok:!1,reason:"missing-root"};p=c,y="",o="all",u="all";try{const s=await B();return t.setAttribute("aria-busy","false"),g(t,s),{ok:!0,count:((r=s.posts)==null?void 0:r.length)||0}}catch(s){return t.setAttribute("aria-busy","false"),g(t,null,{error:s}),{ok:!1,reason:String((s==null?void 0:s.message)||s)}}}export{q as initZhangJunan,_ as zhangJunanDetailHtml};
