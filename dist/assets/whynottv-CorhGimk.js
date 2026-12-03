import{e as n,t as e}from"./index-CxzRlsUS.js";const k="./data/whynottv-episodes.json",u=25,S="#research/podcast",b="https://podcasts.apple.com/tw/podcast/whynottv-podcast/id1824936911";let y=null,d=null,v=u,g="";async function A(){return y||d||(d=(async()=>{const t=await fetch(k,{cache:"no-cache"});if(!t.ok)throw new Error(`HTTP ${t.status}`);return y=await t.json(),y})().catch(t=>{throw d=null,t}),d)}function T(t){if(!t)return"";try{const a=new Date(t);return Number.isNaN(a.getTime())?t:new Intl.DateTimeFormat(void 0,{timeZone:"Asia/Taipei",year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}catch{return t}}function L(t){return(t==null?void 0:t.notesQuality)==="listened"&&Array.isArray(t.stockAnalysis)&&t.stockAnalysis.length>0}function E(t){const a=(t==null?void 0:t.episodes)||[],i=g.trim().toLowerCase();return i?a.filter(s=>[s.title,s.subtitle,s.ep!=null?`ep${s.ep}`:"",s.ep!=null?String(s.ep):"",...s.stockAnalysis||[],...s.keyPoints||[],...s.rssTeaser||[]].filter(Boolean).join(`
`).toLowerCase().includes(i)):a}function P(t){const a=L(t),i=t.ep!=null?`<span class="wn-ep-num">EP${n(String(t.ep))}</span>`:"",s=t.pubDateTw?`<time class="wn-ep-date" datetime="${n(t.pubDateIso||t.pubDateTw)}">${n(t.pubDateTw)}</time>`:"",h=a?`<span class="wn-ep-badge wn-ep-badge-listened">${n(e("whynottvBadgeListened"))}</span>`:`<span class="wn-ep-badge wn-ep-badge-rss">${n(e("whynottvBadgeRssOnly"))}</span>`,p=t.title||(t.ep!=null?`EP${t.ep}`:e("whynottvUntitled"));let o="";if(a){const r=(t.stockAnalysis||[]).filter(Boolean);o+=`<p class="wn-ep-kicker wn-ep-kicker-stock">${n(e("whynottvStockAnalysis"))}</p>`,o+=`<ul class="wn-ep-points wn-ep-stock">${r.map(l=>`<li>${n(l)}</li>`).join("")}</ul>`;const c=(t.rssTeaser||t.keyPoints||[]).filter(Boolean);if(c.length&&(o+=`<details class="wn-ep-rss-details"><summary>${n(e("whynottvRssTeaserToggle"))}</summary>`,o+=`<ul class="wn-ep-points wn-ep-rss">${c.map(l=>`<li>${n(l)}</li>`).join("")}</ul></details>`),t.listenedAt||t.transcriptSource){const l=[];t.listenedAt&&l.push(e("whynottvListenedAt",{date:String(t.listenedAt).slice(0,16).replace("T"," ")})),t.transcriptSource&&l.push(String(t.transcriptSource)),o+=`<p class="wn-ep-source-note">${n(l.join(" · "))}</p>`}}else{const r=(t.keyPoints||[]).filter(Boolean);o+=`<p class="wn-ep-kicker">${n(e("whynottvKeyPoints"))}</p>`,r.length?o+=`<ul class="wn-ep-points">${r.map(l=>`<li>${n(l)}</li>`).join("")}</ul>`:o+=`<p class="wn-ep-empty">${n(e("whynottvNotesThin"))}</p>`;const c=t.notesQuality==="teaser"||t.notesQuality==="title-only"||!r.length?`<p class="wn-ep-source-note">${n(e("whynottvTeaserNote"))}</p>`:`<p class="wn-ep-source-note">${n(e("whynottvRssOnlyNote"))}</p>`;o+=c}const w=t.link?`<a class="wn-ep-link" href="${n(t.link)}" target="_blank" rel="noopener noreferrer">${n(e("whynottvListen"))}</a>`:"";return`
    <article class="wn-ep${a?" wn-ep-listened":" wn-ep-rss-only"}" data-ep="${n(String(t.ep??""))}" data-quality="${n(a?"listened":"rss-only")}">
      <header class="wn-ep-head">
        <div class="wn-ep-meta">${i}${h}${s}</div>
        <h4 class="wn-ep-title">${n(p)}</h4>
      </header>
      <div class="wn-ep-body">
        ${o}
        <div class="wn-ep-actions">${w}</div>
      </div>
    </article>`}function $(t,a,{error:i}={}){var f;if(i){t.innerHTML=`
      <div class="wn-error" role="alert">
        <p>${n(e("whynottvLoadError",{msg:String(i.message||i)}))}</p>
        <a class="pc-link pc-link-ext" href="${b}" target="_blank" rel="noopener noreferrer">${n(e("podcastsWhynottvApple"))}</a>
      </div>`;return}const s=E(a),h=(a.episodes||[]).length,p=s.slice(0,v),o=Math.max(0,s.length-p.length),w=T(a.asOf),r=a.counts||{};t.innerHTML=`
    <div class="wn-toolbar">
      <div class="wn-toolbar-stats" aria-live="polite">
        <span class="wn-stat">${n(e("whynottvEpisodeCount",{n:String(h)}))}</span>
        ${r.listened?`<span class="wn-stat wn-stat-listened">${n(e("whynottvListenedCount",{n:String(r.listened)}))}</span>`:""}
        ${w?`<span class="wn-asof">${n(e("whynottvAsOf",{date:w}))}</span>`:""}
        ${r.notesEmpty?`<span class="wn-stat-muted">${n(e("whynottvEmptyCount",{n:String(r.notesEmpty)}))}</span>`:""}
      </div>
      <label class="wn-search">
        <span class="wn-search-label">${n(e("whynottvSearchLabel"))}</span>
        <input type="search" class="wn-search-input" data-wn-search
          placeholder="${n(e("whynottvSearchPlaceholder"))}"
          value="${n(g)}" autocomplete="off" />
      </label>
    </div>

    <p class="wn-source-line">
      ${n(e("whynottvSourceLine"))}
      <a class="pc-link pc-link-ext" href="${n(((f=a.show)==null?void 0:f.feedUrl)||"")}" target="_blank" rel="noopener noreferrer">SoundOn RSS</a>
      ·
      <a class="pc-link pc-link-ext" href="${b}" target="_blank" rel="noopener noreferrer">${n(e("podcastsWhynottvApple"))}</a>
      ·
      <a class="pc-link" href="${S}">${n(e("podcastsGotoResearch"))}</a>
    </p>

    <div class="wn-list">
      ${p.length?p.map(P).join(""):`<p class="wn-empty">${n(e("whynottvNoResults"))}</p>`}
    </div>

    <div class="wn-pager">
      ${o>0?`<button type="button" class="wn-load-more" data-wn-more>
              ${n(e("whynottvLoadMore",{n:String(Math.min(u,o)),left:String(o)}))}
            </button>`:s.length?`<p class="wn-pager-done">${n(e("whynottvShowingAll",{n:String(s.length)}))}</p>`:""}
    </div>`;const c=t.querySelector("[data-wn-search]");if(c){let m=null;c.addEventListener("input",()=>{clearTimeout(m),m=setTimeout(()=>{g=c.value||"",v=u,$(t,a)},180)})}const l=t.querySelector("[data-wn-more]");l&&l.addEventListener("click",()=>{v+=u,$(t,a)})}function H(){return`
    <article class="pc-card pc-card-whynottv" id="podcast-whynottv" data-podcast="whynottv">
      <header class="pc-card-head pc-card-head-whynottv">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-library">${n(e("whynottvLibraryBadge"))}</span>
          <span class="pc-card-badge pc-badge-cn">${n(e("podcastsWhynottvMarket"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${n(e("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${n(e("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${n(e("podcastsWhynottvTitle"))}</h3>
        <p class="pc-card-blurb">${n(e("podcastsWhynottvLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="wn-disclaimer" role="note">${n(e("whynottvDisclaimer"))}</p>
        <div id="wn-root" class="wn-root" aria-busy="true">
          <p class="wn-loading">${n(e("whynottvLoading"))}</p>
        </div>
      </div>
    </article>`}function N(){return H()}async function B(t="#wn-root"){var i;const a=typeof t=="string"?document.querySelector(t):t;if(!a)return{ok:!1,reason:"missing-root"};v=u,g="";try{const s=await A();return a.setAttribute("aria-busy","false"),$(a,s),{ok:!0,count:((i=s.episodes)==null?void 0:i.length)||0}}catch(s){return a.setAttribute("aria-busy","false"),$(a,null,{error:s}),{ok:!1,reason:String((s==null?void 0:s.message)||s)}}}export{B as initWhynottv,N as whynottvDetailHtml};
