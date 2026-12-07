import{e as s,t as a}from"./index-NpSEI8Qq.js";const A="./data/gooaye-episodes.json",d=25,v="#research/podcast",S="https://podcasts.apple.com/tw/podcast/gooaye-%E8%82%A1%E7%99%8C/id1500839292";let $=null,y=null,f=d,m="";async function T(){return $||y||(y=(async()=>{const e=await fetch(A,{cache:"no-cache"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return $=await e.json(),$})().catch(e=>{throw y=null,e}),y)}function E(e){if(!e)return"";try{const o=new Date(e);return Number.isNaN(o.getTime())?e:new Intl.DateTimeFormat(void 0,{timeZone:"Asia/Taipei",year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(o)}catch{return e}}function L(e){return(e==null?void 0:e.notesQuality)==="listened"&&Array.isArray(e.stockAnalysis)&&e.stockAnalysis.length>0}function w(e){const o=(e==null?void 0:e.episodes)||[],r=m.trim().toLowerCase();return r?o.filter(t=>[t.title,t.subtitle,t.ep!=null?`ep${t.ep}`:"",t.ep!=null?String(t.ep):"",...t.stockAnalysis||[],...t.keyPoints||[],...t.rssTeaser||[]].filter(Boolean).join(`
`).toLowerCase().includes(r)):o}function P(e){const o=L(e),r=e.ep!=null?`<span class="gy-ep-num">EP${s(String(e.ep))}</span>`:"",t=e.pubDateTw?`<time class="gy-ep-date" datetime="${s(e.pubDateIso||e.pubDateTw)}">${s(e.pubDateTw)}</time>`:"",p=o?`<span class="gy-ep-badge gy-ep-badge-listened">${s(a("gooayeBadgeListened"))}</span>`:`<span class="gy-ep-badge gy-ep-badge-rss">${s(a("gooayeBadgeRssOnly"))}</span>`,g=e.title||(e.ep!=null?`EP${e.ep}`:a("gooayeUntitled"));let n="";if(o){const l=(e.stockAnalysis||[]).filter(Boolean);n+=`<p class="gy-ep-kicker gy-ep-kicker-stock">${s(a("gooayeStockAnalysis"))}</p>`,n+=`<ul class="gy-ep-points gy-ep-stock">${l.map(i=>`<li>${s(i)}</li>`).join("")}</ul>`;const c=(e.rssTeaser||e.keyPoints||[]).filter(Boolean);if(c.length&&(n+=`<details class="gy-ep-rss-details"><summary>${s(a("gooayeRssTeaserToggle"))}</summary>`,n+=`<ul class="gy-ep-points gy-ep-rss">${c.map(i=>`<li>${s(i)}</li>`).join("")}</ul></details>`),e.listenedAt||e.transcriptSource){const i=[];e.listenedAt&&i.push(a("gooayeListenedAt",{date:String(e.listenedAt).slice(0,16).replace("T"," ")})),e.transcriptSource&&i.push(String(e.transcriptSource)),n+=`<p class="gy-ep-source-note">${s(i.join(" · "))}</p>`}}else{const l=(e.keyPoints||[]).filter(Boolean),c=e.notesQuality==="teaser"&&l.length>0&&l.length<=2;n+=`<p class="gy-ep-kicker">${s(a(c?"gooayeTeaserKicker":"gooayeKeyPoints"))}</p>`,l.length?n+=`<ul class="gy-ep-points">${l.map(h=>`<li>${s(h)}</li>`).join("")}</ul>`:n+=`<p class="gy-ep-empty">${s(a("gooayeNotesThin"))}</p>`;const i=e.notesQuality==="teaser"||e.notesQuality==="title-only"||!l.length?`<p class="gy-ep-source-note">${s(a("gooayeTeaserNote"))}</p>`:`<p class="gy-ep-source-note">${s(a("gooayeRssOnlyNote"))}</p>`;n+=i}const u=e.link?`<a class="gy-ep-link" href="${s(e.link)}" target="_blank" rel="noopener noreferrer">${s(a("gooayeListen"))}</a>`:"";return`
    <article class="gy-ep${o?" gy-ep-listened":" gy-ep-rss-only"}" data-ep="${s(String(e.ep??""))}" data-quality="${s(o?"listened":"rss-only")}">
      <header class="gy-ep-head">
        <div class="gy-ep-meta">${r}${p}${t}</div>
        <h4 class="gy-ep-title">${s(g)}</h4>
      </header>
      <div class="gy-ep-body">
        ${n}
        <div class="gy-ep-actions">${u}</div>
      </div>
    </article>`}function b(e,o,{error:r}={}){var h;if(r){e.innerHTML=`
      <div class="gy-error" role="alert">
        <p>${s(a("gooayeLoadError",{msg:String(r.message||r)}))}</p>
        <a class="pc-link pc-link-ext" href="${S}" target="_blank" rel="noopener noreferrer">${s(a("podcastsGooayeApple"))}</a>
      </div>`;return}const t=w(o),p=(o.episodes||[]).length,g=t.slice(0,f),n=Math.max(0,t.length-g.length),u=E(o.asOf),l=o.counts||{};e.innerHTML=`
    <div class="gy-toolbar">
      <div class="gy-toolbar-stats" aria-live="polite">
        <span class="gy-stat">${s(a("gooayeEpisodeCount",{n:String(p)}))}</span>
        ${l.listened?`<span class="gy-stat gy-stat-listened">${s(a("gooayeListenedCount",{n:String(l.listened)}))}</span>`:""}
        ${u?`<span class="gy-asof">${s(a("gooayeAsOf",{date:u}))}</span>`:""}
        ${l.notesEmpty?`<span class="gy-stat-muted">${s(a("gooayeEmptyCount",{n:String(l.notesEmpty)}))}</span>`:""}
      </div>
      <label class="gy-search">
        <span class="gy-search-label">${s(a("gooayeSearchLabel"))}</span>
        <input type="search" class="gy-search-input" data-gy-search
          placeholder="${s(a("gooayeSearchPlaceholder"))}"
          value="${s(m)}" autocomplete="off" />
      </label>
    </div>

    <p class="gy-source-line">
      ${s(a("gooayeSourceLine"))}
      <a class="pc-link pc-link-ext" href="${s(((h=o.show)==null?void 0:h.feedUrl)||"")}" target="_blank" rel="noopener noreferrer">SoundOn RSS</a>
      ·
      <a class="pc-link pc-link-ext" href="${S}" target="_blank" rel="noopener noreferrer">${s(a("podcastsGooayeApple"))}</a>
      ·
      <a class="pc-link" href="${v}">${s(a("podcastsGotoResearch"))}</a>
    </p>

    <div class="gy-list">
      ${g.length?g.map(P).join(""):`<p class="gy-empty">${s(a("gooayeNoResults"))}</p>`}
    </div>

    <div class="gy-pager">
      ${n>0?`<button type="button" class="gy-load-more" data-gy-more>
              ${s(a("gooayeLoadMore",{n:String(Math.min(d,n)),left:String(n)}))}
            </button>`:t.length?`<p class="gy-pager-done">${s(a("gooayeShowingAll",{n:String(t.length)}))}</p>`:""}
    </div>`;const c=e.querySelector("[data-gy-search]");if(c){let k=null;c.addEventListener("input",()=>{clearTimeout(k),k=setTimeout(()=>{m=c.value||"",f=d,b(e,o)},180)})}const i=e.querySelector("[data-gy-more]");i&&i.addEventListener("click",()=>{f+=d,b(e,o)})}function C(){return`
    <article class="pc-card pc-card-gooaye" id="podcast-gooaye" data-podcast="gooaye">
      <header class="pc-card-head pc-card-head-gooaye">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-library">${s(a("gooayeLibraryBadge"))}</span>
          <span class="pc-card-badge pc-badge-tw">${s(a("podcastsGooayeMarket"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${s(a("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${s(a("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${s(a("podcastsGooayeTitle"))}</h3>
        <p class="pc-card-blurb">${s(a("podcastsGooayeLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="gy-disclaimer" role="note">${s(a("gooayeDisclaimer"))}</p>
        <div id="gy-root" class="gy-root" aria-busy="true">
          <p class="gy-loading">${s(a("gooayeLoading"))}</p>
        </div>
      </div>
    </article>`}function G(){return C()}async function B(e="#gy-root"){var r;const o=typeof e=="string"?document.querySelector(e):e;if(!o)return{ok:!1,reason:"missing-root"};f=d,m="";try{const t=await T();return o.setAttribute("aria-busy","false"),b(o,t),{ok:!0,count:((r=t.episodes)==null?void 0:r.length)||0}}catch(t){return o.setAttribute("aria-busy","false"),b(o,null,{error:t}),{ok:!1,reason:String((t==null?void 0:t.message)||t)}}}export{G as gooayeDetailHtml,B as initGooaye};
