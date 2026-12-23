const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/godzilla-B9XoDLRE.js","assets/index-Be-XGM4v.js","assets/index-tx87aiPK.css","assets/godzilla-BU6ICy_6.css","assets/jensen-aAHZ-VIa.js","assets/jensen-gXzkL3OR.css","assets/gooaye-BgBmygXL.js","assets/gooaye-Dmuq3u2j.css","assets/xiaojun-BhZNN08X.js","assets/xiaojun-NomJmLiN.css","assets/whynottv-BD58OBD1.js","assets/whynottv-CVOarrSp.css","assets/zhang-junan-Du-Pk3HZ.js","assets/zhang-junan-DWWup8M-.css"])))=>i.map(i=>d[i]);
import{e,t as n,_ as c}from"./index-Be-XGM4v.js";import{l as J}from"./index-Be-XGM4v.js";const f={godzilla:()=>c(()=>import("./godzilla-B9XoDLRE.js"),__vite__mapDeps([0,1,2,3])).then(a=>({init:a.initGodzilla,root:"#gz-root"})),jensen:()=>c(()=>import("./jensen-aAHZ-VIa.js"),__vite__mapDeps([4,1,2,5])).then(a=>({init:a.initJensen,root:"#jh-root"})),gooaye:()=>c(()=>import("./gooaye-BgBmygXL.js"),__vite__mapDeps([6,1,2,7])).then(a=>({html:a.gooayeDetailHtml,init:a.initGooaye,root:"#gy-root"})),xiaojun:()=>c(()=>import("./xiaojun-BhZNN08X.js"),__vite__mapDeps([8,1,2,9])).then(a=>({html:a.xiaojunDetailHtml,init:a.initXiaojun,root:"#xj-root"})),whynottv:()=>c(()=>import("./whynottv-BD58OBD1.js"),__vite__mapDeps([10,1,2,11])).then(a=>({html:a.whynottvDetailHtml,init:a.initWhynottv,root:"#wn-root"})),"zhang-junan":()=>c(()=>import("./zhang-junan-Du-Pk3HZ.js"),__vite__mapDeps([12,1,2,13])).then(a=>({html:a.zhangJunanDetailHtml,init:a.initZhangJunan,root:"#zj-root"}))},j={gooaye:"gooayeLoading",xiaojun:"xiaojunLoading",whynottv:"whynottvLoading","zhang-junan":"zhangJunanLoading"},p=new Map;function z(a){const t=f[a];return t?(p.has(a)||p.set(a,t().catch(s=>{throw p.delete(a),s})),p.get(a)):Promise.resolve(null)}function b(a){return`<p class="pc-show-loading" role="status">${e(n(j[a]||"loading"))}</p>`}function L(a,t,s){z(t).then(o=>{!o||r!==t||!s.isConnected||(o.html&&(s.innerHTML=o.html()),o.init(o.root))}).catch(o=>{var l;if(console.warn(`podcast show ${t} load failed`,o),r!==t||!s.isConnected)return;const d=_(t),i=d&&s.querySelector(d)||s;i.innerHTML=`
        <div class="pc-show-error" role="alert">
          <p>${e(n("podcastsShowLoadFailed"))}</p>
          <button type="button" class="pc-show-retry">${e(n("lookupRetry"))}</button>
        </div>`,(l=i.querySelector(".pc-show-retry"))==null||l.addEventListener("click",()=>{h(a,t,{syncUrl:!1})})})}function _(a){return a==="godzilla"?"#gz-root":a==="jensen"?"#jh-root":null}const m=[{id:"godzilla",titleKey:"godzillaTitle",handleKey:"podcastsGodzillaHandle",blurbKey:"godzillaLead",marketKey:"godzillaUsFocus",market:"US",featured:!0},{id:"jensen",titleKey:"jensenTitle",handleKey:"jensenHandle",blurbKey:"jensenLead",marketKey:"jensenUsFocus",market:"US",featured:!0},{id:"gooaye",titleKey:"podcastsGooayeTitle",handleKey:null,blurbKey:"podcastsGooayeLead",marketKey:"podcastsGooayeMarket",market:"TW",featured:!1},{id:"xiaojun",titleKey:"podcastsXiaojunTitle",handleKey:"podcastsXiaojunHandle",blurbKey:"podcastsXiaojunLead",marketKey:"podcastsXiaojunMarket",market:"CN",featured:!1},{id:"whynottv",titleKey:"podcastsWhynottvTitle",handleKey:"podcastsWhynottvHandle",blurbKey:"podcastsWhynottvLead",marketKey:"podcastsWhynottvMarket",market:"CN",featured:!1},{id:"zhang-junan",titleKey:"podcastsZhangJunanTitle",handleKey:"podcastsZhangJunanHandle",blurbKey:"podcastsZhangJunanLead",marketKey:"podcastsZhangJunanMarket",market:"TW",featured:!1}],u={godzilla:"godzilla","godzilla-playbook":"godzilla",playbook:"godzilla",哥吉拉:"godzilla",哥吉拉心法:"godzilla",jensen:"jensen",huang:"jensen","jensen-huang":"jensen",nvidia:"jensen","jen-hsun":"jensen",etl:"jensen",黃仁勳:"jensen",黄仁勋:"jensen",gooaye:"gooaye",股癌:"gooaye",xiaojun:"xiaojun",張小珺:"xiaojun",张小珺:"xiaojun",whynottv:"whynottv",whynot:"whynottv",WhynotTV:"whynottv","zhang-junan":"zhang-junan",zhangjunan:"zhang-junan",張濬安:"zhang-junan",张浚安:"zhang-junan",menu:"menu",all:"menu",index:"menu","":"menu"},w=new Set(["gooaye","xiaojun","whynottv","zhang-junan"]),T="./data/podcast-latest.json",k=7;let g=null;function K(){return g||(g=fetch(T,{cache:"no-cache"}).then(a=>a.ok?a.json():null).catch(()=>null).then(a=>(a||(g=null),a))),g}function S(a){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(a||"");return t?`${t[1]}/${t[2]}/${t[3]}`:""}function C(a){const t=Date.parse(`${a}T00:00:00+08:00`);if(!Number.isFinite(t))return!1;const s=(Date.now()-t)/864e5;return s>=-1&&s<=k}async function E(a){const t=await K(),s=t==null?void 0:t.shows;s&&a.querySelectorAll("[data-pc-latest]").forEach(o=>{const d=s[o.dataset.pcLatest],i=S(d==null?void 0:d.latestDate);if(!d||!d.latestTitle||!i||!Number.isFinite(d.count))return;const l=d.kind==="posts",v=!l&&C(d.latestDate);o.innerHTML=`
      <p class="pc-menu-latest-title">${v?`<span class="pc-menu-new">${e(n("podcastsNewBadge"))}</span>`:""}${e(n(l?"podcastsLatestPost":"podcastsLatestEpisode",{title:d.latestTitle}))}</p>
      <p class="pc-menu-latest-meta">${e(n(l?"podcastsLatestMetaPosts":"podcastsLatestMeta",{date:i,n:String(d.count)}))}</p>`,o.hidden=!1})}let r="menu",y=null;function $(a){if(a==null||a==="")return"menu";const t=String(a).trim(),s=t.toLowerCase();return u[s]?u[s]:u[t]?u[t]:m.some(o=>o.id===s)?s:"menu"}function D(){return`
    <article class="pc-card pc-card-featured" id="podcast-godzilla" data-podcast="godzilla">
      <header class="pc-card-head">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-featured">${e(n("podcastsFeatured"))}</span>
          <span class="pc-card-badge pc-badge-us">${e(n("godzillaUsFocus"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${e(n("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${e(n("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${e(n("godzillaTitle"))}</h3>
        <p class="pc-card-handle">${e(n("podcastsGodzillaHandle"))}</p>
        <p class="pc-card-blurb">${e(n("godzillaLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="gz-disclaimer" role="note">${e(n("godzillaDisclaimer"))}</p>
        <div id="gz-root" class="gz-root">${b("godzilla")}</div>
      </div>
    </article>`}function H(){return`
    <article class="pc-card pc-card-featured pc-card-jensen" id="podcast-jensen" data-podcast="jensen">
      <header class="pc-card-head pc-card-head-jensen">
        <div class="pc-card-identity">
          <span class="pc-card-badge pc-badge-featured">${e(n("podcastsFeatured"))}</span>
          <span class="pc-card-badge pc-badge-us">${e(n("jensenUsFocus"))}</span>
          <span class="pc-card-badge pc-badge-candidate">${e(n("godzillaBadgeCandidate"))}</span>
          <span class="pc-card-badge pc-badge-watch">${e(n("godzillaBadgeWatch"))}</span>
        </div>
        <h3 class="pc-card-title">${e(n("jensenTitle"))}</h3>
        <p class="pc-card-handle">${e(n("jensenHandle"))}</p>
        <p class="pc-card-blurb">${e(n("jensenLead"))}</p>
      </header>
      <div class="pc-card-body">
        <p class="jh-disclaimer" role="note">${e(n("jensenDisclaimer"))}</p>
        <div id="jh-root" class="jh-root">${b("jensen")}</div>
      </div>
    </article>`}function x(){return m.map(a=>{const t=a.market==="TW"?"pc-badge-tw":a.market==="CN"?"pc-badge-cn":"pc-badge-us",s=a.featured?`<span class="pc-card-badge pc-badge-featured">${e(n("podcastsFeatured"))}</span>`:a.id==="gooaye"||a.id==="xiaojun"||a.id==="whynottv"||a.id==="zhang-junan"?`<span class="pc-card-badge pc-badge-library">${e(n(a.id==="gooaye"?"gooayeLibraryBadge":a.id==="xiaojun"?"xiaojunLibraryBadge":a.id==="whynottv"?"whynottvLibraryBadge":"zhangJunanLibraryBadge"))}</span>`:`<span class="pc-card-badge pc-badge-stub">${e(n("podcastsStubBadge"))}</span>`,o=a.handleKey?`<p class="pc-menu-handle">${e(n(a.handleKey))}</p>`:"";return`
      <button type="button" class="pc-menu-card" data-pc-cat="${e(a.id)}">
        <div class="pc-menu-badges">
          ${s}
          <span class="pc-card-badge ${t}">${e(n(a.marketKey))}</span>
          <span class="pc-card-badge pc-badge-candidate">${e(n("godzillaBadgeCandidate"))}</span>
        </div>
        <h3 class="pc-menu-title">${e(n(a.titleKey))}</h3>
        ${o}
        <p class="pc-menu-blurb">${e(n(a.blurbKey))}</p>
        ${w.has(a.id)?`<div class="pc-menu-latest" data-pc-latest="${e(a.id)}" hidden></div>`:""}
        <span class="pc-menu-cta">${e(n("podcastsOpenCategory"))}</span>
      </button>`}).join("")}function A(a){return[{id:"menu",label:n("podcastsCatMenu")},...m.map(s=>({id:s.id,label:n(s.titleKey)}))].map(s=>`<button type="button" class="pc-tab${s.id===a?" is-active":""}" data-pc-cat="${e(s.id)}" id="pc-tab-${e(s.id)}" role="tab" aria-selected="${s.id===a}" aria-controls="pc-panel" tabindex="${s.id===a?0:-1}">${e(s.label)}</button>`).join("")}function P(a){return a==="godzilla"?D():a==="jensen"?H():j[a]?b(a):`
    <div class="pc-menu" role="group" aria-label="${e(n("podcastsCatMenu"))}">
      <p class="pc-menu-lead">${e(n("podcastsMenuLead"))}</p>
      <div class="pc-menu-grid">${x()}</div>
    </div>`}function W(a){return!a||a==="menu"?"#podcasts":`#podcasts/${a}`}function M(a){const t=W(a);location.hash!==t&&history.replaceState(null,"",t)}function h(a,t,{syncUrl:s=!0}={}){const o=$(t);r=o,s&&M(o),a.innerHTML=`
    <div class="pc-tabs-wrap">
      <div class="pc-tabs" role="tablist" aria-label="${e(n("podcastsCategories"))}">
        ${A(o)}
      </div>
    </div>
    <div class="pc-panel" id="pc-panel" role="tabpanel" aria-labelledby="pc-tab-${e(o)}" data-pc-panel="${e(o)}">
      ${P(o)}
    </div>`,a.querySelectorAll("[data-pc-cat]").forEach(i=>{i.addEventListener("click",()=>{h(a,i.dataset.pcCat,{syncUrl:!0})})}),o==="menu"&&E(a);const d=a.querySelector(".pc-panel");d&&f[o]&&L(a,o,d)}function R(a,{syncUrl:t=!0}={}){return y?(h(y,a,{syncUrl:t}),{ok:!0,category:r}):{ok:!1,reason:"missing-root"}}function F(){return r}function B(a="#pc-root",t={}){const o=(typeof a=="string"?document.querySelector(a):a)||document.querySelector("#pc-root");if(!o)return{ok:!1,reason:"missing-root"};y=o;const d=$(t.category??"menu");return h(o,d,{syncUrl:t.syncUrl!==!1}),{ok:!0,category:r}}export{m as PODCAST_CATEGORIES,F as getPodcastCategory,B as initPodcasts,$ as normalizePodcastCategory,J as renderPodcastsSection,R as setPodcastCategory};
