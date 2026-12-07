import{e as s,t as a}from"./index-NpSEI8Qq.js";const k="./data/xiaojun-episodes.json",d=25,A="#research/podcast",b="https://podcasts.apple.com/tw/podcast/%E5%BC%A0%E5%B0%8F%E7%8F%BAj%C3%B9n-%E5%95%86%E4%B8%9A%E8%AE%BF%E8%B0%88%E5%BD%95/id1634356920";let h=null,p=null,g=d,$="";async function S(){return h||p||(p=(async()=>{const e=await fetch(k,{cache:"no-cache"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return h=await e.json(),h})().catch(e=>{throw p=null,e}),p)}function v(e){if(!e)return"";try{const n=new Date(e);return Number.isNaN(n.getTime())?e:new Intl.DateTimeFormat(void 0,{timeZone:"Asia/Taipei",year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(n)}catch{return e}}function E(e){return(e==null?void 0:e.notesQuality)==="listened"&&Array.isArray(e.stockAnalysis)&&e.stockAnalysis.length>0}function T(e){const n=(e==null?void 0:e.episodes)||[],l=$.trim().toLowerCase();return l?n.filter(t=>[t.title,t.subtitle,t.ep!=null?`ep${t.ep}`:"",t.ep!=null?String(t.ep):"",...t.stockAnalysis||[],...t.keyPoints||[],...t.rssTeaser||[]].filter(Boolean).join(`
`).toLowerCase().includes(l)):n}function L(e){const n=E(e),l=e.ep!=null?`<span class="xj-ep-num">EP${s(String(e.ep))}</span>`:"",t=e.pubDateTw?`<time class="xj-ep-date" datetime="${s(e.pubDateIso||e.pubDateTw)}">${s(e.pubDateTw)}</time>`:"",j=n?`<span class="xj-ep-badge xj-ep-badge-listened">${s(a("xiaojunBadgeListened"))}</span>`:`<span class="xj-ep-badge xj-ep-badge-rss">${s(a("xiaojunBadgeRssOnly"))}</span>`,u=e.title||(e.ep!=null?`EP${e.ep}`:a("xiaojunUntitled"));let i="";if(n){const r=(e.stockAnalysis||[]).filter(Boolean);i+=`<p class="xj-ep-kicker xj-ep-kicker-stock">${s(a("xiaojunStockAnalysis"))}</p>`,i+=`<ul class="xj-ep-points xj-ep-stock">${r.map(o=>`<li>${s(o)}</li>`).join("")}</ul>`;const c=(e.rssTeaser||e.keyPoints||[]).filter(Boolean);if(c.length&&(i+=`<details class="xj-ep-rss-details"><summary>${s(a("xiaojunRssTeaserToggle"))}</summary>`,i+=`<ul class="xj-ep-points xj-ep-rss">${c.map(o=>`<li>${s(o)}</li>`).join("")}</ul></details>`),e.listenedAt||e.transcriptSource){const o=[];e.listenedAt&&o.push(a("xiaojunListenedAt",{date:String(e.listenedAt).slice(0,16).replace("T"," ")})),e.transcriptSource&&o.push(String(e.transcriptSource)),i+=`<p class="xj-ep-source-note">${s(o.join(" · "))}</p>`}}else{const r=(e.keyPoints||[]).filter(Boolean);i+=`<p class="xj-ep-kicker">${s(a("xiaojunKeyPoints"))}</p>`,r.length?i+=`<ul class="xj-ep-points">${r.map(o=>`<li>${s(o)}</li>`).join("")}</ul>`:i+=`<p class="xj-ep-empty">${s(a("xiaojunNotesThin"))}</p>`;const c=e.notesQuality==="teaser"||e.notesQuality==="title-only"||!r.length?`<p class="xj-ep-source-note">${s(a("xiaojunTeaserNote"))}</p>`:`<p class="xj-ep-source-note">${s(a("xiaojunRssOnlyNote"))}</p>`;i+=c}const x=e.link?`<a class="xj-ep-link" href="${s(e.link)}" target="_blank" rel="noopener noreferrer">${s(a("xiaojunListen"))}</a>`:"";return`
    <article class="xj-ep${n?" xj-ep-listened":" xj-ep-rss-only"}" data-ep="${s(String(e.ep??""))}" data-quality="${s(n?"listened":"rss-only")}">
      <header class="xj-ep-head">
        <div class="xj-ep-meta">${l}${j}${t}</div>
        <h4 class="xj-ep-title">${s(u)}</h4>
      </header>
      <div class="xj-ep-body">
        ${i}
        <div class="xj-ep-actions">${x}</div>
      </div>
    </article>`}function f(e,n,{error:l}={}){var m;if(l){e.innerHTML=`
      <div class="xj-error" role="alert">
        <p>${s(a("xiaojunLoadError",{msg:String(l.message||l)}))}</p>
        <a class="pc-link pc-link-ext" href="${b}" target="_blank" rel="noopener noreferrer">${s(a("podcastsXiaojunApple"))}</a>
      </div>`;return}const t=T(n),j=(n.episodes||[]).length,u=t.slice(0,g),i=Math.max(0,t.length-u.length),x=v(n.asOf),r=n.counts||{};e.innerHTML=`
    <div class="xj-toolbar">
      <div class="xj-toolbar-stats" aria-live="polite">
        <span class="xj-stat">${s(a("xiaojunEpisodeCount",{n:String(j)}))}</span>
        ${r.listened?`<span class="xj-stat xj-stat-listened">${s(a("xiaojunListenedCount",{n:String(r.listened)}))}</span>`:""}
        ${x?`<span class="xj-asof">${s(a("xiaojunAsOf",{date:x}))}</span>`:""}
        ${r.notesEmpty?`<span class="xj-stat-muted">${s(a("xiaojunEmptyCount",{n:String(r.notesEmpty)}))}</span>`:""}
      </div>
      <label class="xj-search">
        <span class="xj-search-label">${s(a("xiaojunSearchLabel"))}</span>
        <input type="search" class="xj-search-input" data-xj-search
          placeholder="${s(a("xiaojunSearchPlaceholder"))}"
          value="${s($)}" autocomplete="off" />
      </label>
    </div>

    <p class="xj-source-line">
      ${s(a("xiaojunSourceLine"))}
      <a class="pc-link pc-link-ext" href="${s(((m=n.show)==null?void 0:m.feedUrl)||"")}" target="_blank" rel="noopener noreferrer">SoundOn RSS</a>
      ·
      <a class="pc-link pc-link-ext" href="${b}" target="_blank" rel="noopener noreferrer">${s(a("podcastsXiaojunApple"))}</a>
      ·
      <a class="pc-link" href="${A}">${s(a("podcastsGotoResearch"))}</a>
    </p>

    <div class="xj-list">
      ${u.length?u.map(L).join(""):`<p class="xj-empty">${s(a("xiaojunNoResults"))}</p>`}
    </div>

    <div class="xj-pager">
      ${i>0?`<button type="button" class="xj-load-more" data-xj-more>
              ${s(a("xiaojunLoadMore",{n:String(Math.min(d,i)),left:String(i)}))}
            </button>`:t.length?`<p class="xj-pager-done">${s(a("xiaojunShowingAll",{n:String(t.length)}))}</p>`:""}
    </div>`;const c=e.querySelector("[data-xj-search]");if(c){let y=null;c.addEventListener("input",()=>{clearTimeout(y),y=setTimeout(()=>{$=c.value||"",g=d,f(e,n)},180)})}const o=e.querySelector("[data-xj-more]");o&&o.addEventListener("click",()=>{g+=d,f(e,n)})}function w(){return`
    <article class="pc-card pc-card-xiaojun" id="podcast-xiaojun" data-podcast="xiaojun">
      <header class="pc-card-head pc-card-head-xiaojun">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-library">${s(a("xiaojunLibraryBadge"))}</span>
          <span class="pc-card-badge pc-badge-cn">${s(a("podcastsXiaojunMarket"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${s(a("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${s(a("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${s(a("podcastsXiaojunTitle"))}</h3>
        <p class="pc-card-blurb">${s(a("podcastsXiaojunLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="xj-disclaimer" role="note">${s(a("xiaojunDisclaimer"))}</p>
        <div id="xj-root" class="xj-root" aria-busy="true">
          <p class="xj-loading">${s(a("xiaojunLoading"))}</p>
        </div>
      </div>
    </article>`}function P(){return w()}async function C(e="#xj-root"){var l;const n=typeof e=="string"?document.querySelector(e):e;if(!n)return{ok:!1,reason:"missing-root"};g=d,$="";try{const t=await S();return n.setAttribute("aria-busy","false"),f(n,t),{ok:!0,count:((l=t.episodes)==null?void 0:l.length)||0}}catch(t){return n.setAttribute("aria-busy","false"),f(n,null,{error:t}),{ok:!1,reason:String((t==null?void 0:t.message)||t)}}}export{C as initXiaojun,P as xiaojunDetailHtml};
