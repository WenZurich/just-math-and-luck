import{e as s,t as l,g as P}from"./index-Cfzr3RUd.js";import{c as _e}from"./index-Cfzr3RUd.js";const H="./data/research-library.json",F="./covers/placeholder-book.svg",O="./covers/placeholder-paper.svg",q="./covers/placeholder-podcast.svg",ee={candidate:"rl-status-candidate",deferred:"rl-status-deferred",adopted:"rl-status-adopted",rejected:"rl-status-rejected"},re={yes:"rl-cand-yes",no:"rl-cand-no",watch:"rl-cand-watch"};function ae(e){return{candidate:l("researchStatusCandidate"),deferred:l("researchStatusDeferred"),adopted:l("researchStatusAdopted"),rejected:l("researchStatusRejected")}[e]||e}function te(e){return{yes:l("researchCandYes"),no:l("researchCandNo"),watch:l("researchCandWatch")}[e]||e}function se(e){return e==="US"?l("usStock"):e==="TW"?l("twStock"):e==="BOTH"?l("researchMarketBoth"):e}function D(e){return e==="paper"?l("researchTypePaper"):e==="podcast"?l("researchTypePodcast"):l("researchTypeBook")}function w(e,a={}){var n;if(!e)return l("researchShelfAdjacent");const r=(n=a==null?void 0:a.shelfLabels)==null?void 0:n[e];if(r&&typeof r=="object")return _(r,e);const t={core_investing:"researchShelfCoreInvesting",value_investing:"researchShelfValueInvesting",business_management:"researchShelfBusiness",life_partner_wisdom:"researchShelfLifePartner",options:"researchShelfOptions",recent_reads:"researchShelfRecentReads",fi_concepts:"researchShelfFiConcepts",money_values:"researchShelfMoneyValues",investing_basics:"researchShelfInvestingBasics",asset_allocation:"researchShelfAssetAllocation",financials:"researchShelfFinancials",market_analysis:"researchShelfMarketAnalysis",econ_analysis:"researchShelfEconAnalysis",psych_randomness:"researchShelfPsych",biographies:"researchShelfBiographies",adjacent:"researchShelfAdjacent"}[e];return t?l(t):e}function le(e={}){return(Array.isArray(e.shelves)?e.shelves:null)||["core_investing","value_investing","business_management","life_partner_wisdom","options","recent_reads","fi_concepts","money_values","investing_basics","asset_allocation","financials","market_analysis","econ_analysis","psych_randomness","biographies","adjacent"]}function _(e,a){if(!e||typeof e!="object")return a;const r=P();return e[r]||e.en||e["zh-Hant"]||a}function K(e){return _(e.titleLocalized,e.title)||""}function ne(e){return _(e.summaryLocalized,e.summary)||""}function ce(e,a){return e.coverUrl?e.coverUrl:e.cover?e.cover:e.type==="paper"?(a==null?void 0:a.defaultCoverPaper)||O:e.type==="podcast"?(a==null?void 0:a.defaultCoverPodcast)||q:(a==null?void 0:a.defaultCoverBook)||F}function oe(e,a){return e.coverFallback?e.coverFallback:e.type==="paper"?(a==null?void 0:a.defaultCoverPaper)||O:e.type==="podcast"?(a==null?void 0:a.defaultCoverPodcast)||q:(a==null?void 0:a.defaultCoverBook)||F}function ie(e){const a=e==null?void 0:e.plainTakeawaysLocalized;if(a&&typeof a=="object"){const r=P(),t=a[r]||a["zh-Hant"]||a.en;if(Array.isArray(t)&&t.length)return t}return Array.isArray(e==null?void 0:e.plainTakeaways)&&e.plainTakeaways.length?e.plainTakeaways:[]}function ue(e){const a=ie(e);return a.length?`<div class="rl-block">
    <h4 class="rl-h">${s(l("researchTakeaways"))}</h4>
    <ul class="rl-takeaways">${a.map(r=>`<li>${s(r)}</li>`).join("")}</ul>
  </div>`:""}function he(e){if(!Array.isArray(e)||!e.length)return"";const a=e.filter(t=>/^https?:\/\//i.test(String(t)));if(!a.length)return"";const r=a.map(t=>`<a href="${s(t)}" target="_blank" rel="noopener noreferrer">${s(t)}</a>`).join(" · ");return`<div class="rl-sources"><span class="rl-k">${s(l("researchSources"))}</span> ${r}</div>`}function de(e,a){const r=ce(e,a),t=oe(e,a),n=K(e)||D(e.type);return`
    <div class="rl-cover-wrap">
      <img
        class="rl-cover"
        src="${s(r)}"
        alt="${s(n)}"
        loading="lazy"
        decoding="async"
        data-rl-fallback="${s(t)}"
      />
    </div>`}function x(e){e.querySelectorAll("img.rl-cover[data-rl-fallback]").forEach(a=>{a.addEventListener("error",()=>{const r=a.dataset.rlFallback;r&&a.getAttribute("src")!==r?a.setAttribute("src",r):a.classList.add("is-broken")})})}function z(e,a={}){const r=e.status||"candidate",t=e.strategyCandidate||"watch",n=e.year!=null?String(e.year):"—",o=(e.authors||[]).join(", ")||"—";return`
    <article class="rl-card" data-rl-id="${s(e.id)}" data-rl-market="${s(e.market)}" data-rl-type="${s(e.type)}" data-rl-shelf="${s(e.shelf||"adjacent")}">
      ${de(e,a)}
      <div class="rl-card-body">
        <header class="rl-card-head">
          <div class="rl-badges">
            <span class="rl-badge rl-type">${s(D(e.type))}</span>
            <span class="rl-badge rl-shelf">${s(w(e.shelf,a))}</span>
            <span class="rl-badge rl-market">${s(se(e.market))}</span>
            <span class="rl-badge ${ee[r]||""}">${s(ae(r))}</span>
            <span class="rl-badge ${re[t]||""}" title="${s(l("researchStrategy"))}">${s(te(t))}</span>
          </div>
          <h3 class="rl-title">${s(K(e))}</h3>
          <p class="rl-meta">${s(o)} · ${s(n)}</p>
        </header>
        <p class="rl-summary">${s(ne(e))}</p>
        ${ue(e)}
        ${he(e.sources)}
      </div>
    </article>`}const S=12;let pe=0;const T=new Map;function fe(e,a,r,t){return`<div class="rl-more" data-rl-more-wrap="${e}">
    <p class="rl-more-count" aria-live="polite">${s(l("researchShownOf",{shown:r,total:t}))}</p>
    <button type="button" class="rl-more-btn" data-rl-more="${e}">${s(l("researchShowMore",{n:Math.min(a,S)}))}</button>
  </div>`}function k(e,a){if(!e.length)return`<div class="rl-grid"><p class="rl-empty">${s(l("researchEmpty"))}</p></div>`;const r=e.slice(0,S),t=r.map(o=>z(o,a)).join("");if(e.length<=S)return`<div class="rl-grid">${t}</div>`;const n=`rlb${++pe}`;return T.set(n,{list:e,meta:a,shown:r.length}),`<div class="rl-grid" data-rl-batch="${n}">${t}</div>${fe(n,e.length-r.length,r.length,e.length)}`}function ye(e){e.querySelectorAll("[data-rl-more]").forEach(a=>{a.addEventListener("click",()=>{var m;const r=a.dataset.rlMore,t=T.get(r),n=e.querySelector(`[data-rl-batch="${r}"]`),o=e.querySelector(`[data-rl-more-wrap="${r}"]`);if(!t||!n||!o)return;const i=t.list.slice(t.shown,t.shown+S),d=document.createElement("div");d.innerHTML=i.map(g=>z(g,t.meta)).join("");const y=[...d.children];y.forEach(g=>{n.appendChild(g),x(g)}),t.shown+=i.length;const b=t.list.length-t.shown,p=(m=y[0])==null?void 0:m.querySelector(".rl-title");p&&(p.setAttribute("tabindex","-1"),p.focus({preventScroll:!0})),b<=0?(o.remove(),T.delete(r)):(o.querySelector(".rl-more-count").textContent=l("researchShownOf",{shown:t.shown,total:t.list.length}),a.textContent=l("researchShowMore",{n:Math.min(b,S)}))})})}function A(e,{market:a,type:r,shelf:t,status:n,candidate:o}){return e.filter(i=>r&&r!=="all"&&i.type!==r||t&&t!=="all"&&(i.shelf||"adjacent")!==t||n&&n!=="all"&&(i.status||"candidate")!==n||o&&o!=="all"&&(i.strategyCandidate||"watch")!==o?!1:!a||a==="all"?!0:a==="US"?i.market==="US"||i.market==="BOTH":a==="TW"?i.market==="TW"||i.market==="BOTH":!0)}function be(e){var r,t,n;const a=(r=e==null?void 0:e.meta)==null?void 0:r.mathGateLocalized;return a&&typeof a=="object"?_(a,(t=e==null?void 0:e.meta)==null?void 0:t.mathGate)||l("researchMathGateBanner"):((n=e==null?void 0:e.meta)==null?void 0:n.mathGate)||l("researchMathGateBanner")}const L=[{id:"book",titleKey:"researchCatBooks",type:"book"},{id:"paper",titleKey:"researchCatPapers",type:"paper"},{id:"podcast",titleKey:"researchCatPodcasts",type:"podcast"},{id:"us",titleKey:"researchCatUs",market:"US"},{id:"tw",titleKey:"researchCatTw",market:"TW"},{id:"candidate",titleKey:"researchCatCandidate",status:"candidate"},{id:"watch",titleKey:"researchCatWatch",candidate:"watch"}],M={menu:"menu",all:"menu",index:"menu",book:"book",books:"book",paper:"paper",papers:"paper",podcast:"podcast",podcasts:"podcast",us:"us",tw:"tw",candidate:"candidate",watch:"watch",watching:"watch"};let E=null,j=null,u={category:"menu",market:"all",type:"all",shelf:"all",status:"all",candidate:"all"};function G(e){if(e==null||e==="")return"menu";const r=String(e).trim().toLowerCase();return M[r]?M[r]:L.some(t=>t.id===r)?r:"menu"}function R(e,a){const r=L.find(t=>t.id===a);return e.category=r?a:"menu",e.market="all",e.type="all",e.shelf="all",e.status="all",e.candidate="all",r&&(r.type&&(e.type=r.type),r.market&&(e.market=r.market),r.status&&(e.status=r.status),r.candidate&&(e.candidate=r.candidate)),e}function ge(e,a){return A(e,{market:a.market||"all",type:a.type||"all",shelf:"all",status:a.status||"all",candidate:a.candidate||"all"}).length}function $e(e){return!e||e.category==="menu"?"#research":e.shelf&&e.shelf!=="all"?`#research/shelf/${encodeURIComponent(e.shelf)}`:`#research/${e.category}`}function I(e){const a=$e(e);location.hash!==a&&history.replaceState(null,"",a)}function B(e){return[{id:"menu",label:l("researchCatMenu")},...L.map(r=>({id:r.id,label:l(r.titleKey)}))].map(r=>`<button type="button" class="rl-tab${r.id===e.category?" is-active":""}" data-rl-cat="${s(r.id)}" role="tab" aria-selected="${r.id===e.category}">${s(r.label)}</button>`).join("")}function ve(e){const a=L.map(r=>{const t=ge(e,r);return`
      <button type="button" class="rl-menu-card" data-rl-cat="${s(r.id)}">
        <h3 class="rl-menu-title">${s(l(r.titleKey))}</h3>
        <p class="rl-menu-count">${t}</p>
        <span class="rl-menu-cta">${s(l("researchOpenCategory"))}</span>
      </button>`}).join("");return`
    <div class="rl-menu" role="group" aria-label="${s(l("researchCategories"))}">
      <p class="rl-menu-lead">${s(l("researchMenuLead"))}</p>
      <div class="rl-menu-grid">${a}</div>
    </div>`}function v(e,a,r,{syncUrl:t=!0}={}){const n=Array.isArray(a==null?void 0:a.items)?a.items:[],o=(a==null?void 0:a.meta)||{},i=le(o);if(t&&I(r),r.category==="menu"){e.innerHTML=`
      <div class="rl-tabs-wrap">
        <div class="rl-tabs" role="tablist" aria-label="${s(l("researchCategories"))}">
          ${B(r)}
        </div>
      </div>
      ${ve(n)}`,U(e,a,r);return}T.clear();const d=A(n,r),y=d.filter(c=>c.type==="book"),b=d.filter(c=>c.type==="paper"),p=d.filter(c=>c.type==="podcast"),m=o.mathGate?`<p class="rl-meta-line">${s(be(a))}</p>`:"",g=[`<button type="button" class="rl-filter rl-shelf-chip${r.shelf==="all"?" is-active":""}" data-rl-shelf="all">${s(l("researchFilterAll"))}</button>`,...i.map(c=>{const f=A(n,{...r,shelf:c}).length;return f?`<button type="button" class="rl-filter rl-shelf-chip${r.shelf===c?" is-active":""}" data-rl-shelf="${s(c)}">${s(w(c,o))} <span class="rl-chip-count">${f}</span></button>`:""})].join(""),W=[["all",l("researchFilterAll")],["candidate",l("researchStatusCandidate")],["deferred",l("researchStatusDeferred")],["adopted",l("researchStatusAdopted")],["rejected",l("researchStatusRejected")]].map(([c,f])=>{const h=A(n,{...r,status:c==="all"?"all":c}).length;return c!=="all"&&!n.some($=>($.status||"candidate")===c)?"":`<button type="button" class="rl-filter${r.status===c?" is-active":""}" data-rl-status="${c}">${s(f)}${c==="all"?"":` <span class="rl-chip-count">${h}</span>`}</button>`}).join("");function V(c){if(!c.length)return`<p class="rl-empty">${s(l("researchEmpty"))}</p>`;if(r.shelf&&r.shelf!=="all")return k(c,o);const f=i.filter(h=>c.some($=>($.shelf||"adjacent")===h));return f.length?f.map(h=>{const $=c.filter(Z=>(Z.shelf||"adjacent")===h);return`<section class="rl-shelf-group" data-shelf="${s(h)}" aria-label="${s(w(h,o))}">
          <h4 class="rl-shelf-title">${s(w(h,o))} <span class="rl-list-count">(${$.length})</span></h4>
          ${k($,o)}
        </section>`}).join(""):k(c,o)}const N=r.type==="all"||r.type==="book",Y=r.type==="all"||r.type==="paper",J=r.type==="all"||r.type==="podcast",C=[];N&&C.push(`<section class="rl-list" aria-label="${s(l("researchTypeBook"))}">
        <h3 class="rl-list-title">${s(l("researchTypeBook"))} <span class="rl-list-count">(${y.length})</span></h3>
        ${V(y)}
      </section>`),Y&&C.push(`<section class="rl-list" aria-label="${s(l("researchTypePaper"))}">
        <h3 class="rl-list-title">${s(l("researchTypePaper"))} <span class="rl-list-count">(${b.length})</span></h3>
        ${k(b,o)}
      </section>`),J&&C.push(`<section class="rl-list" aria-label="${s(l("researchTypePodcast"))}">
        <h3 class="rl-list-title">${s(l("researchTypePodcast"))} <span class="rl-list-count">(${p.length})</span></h3>
        ${k(p,o)}
      </section>`);const Q=r.category==="us"||r.category==="tw"?"":`<div class="rl-filter-group" role="group" aria-label="${s(l("market"))}">
        <button type="button" class="rl-filter${r.market==="all"?" is-active":""}" data-rl-market="all">${s(l("researchFilterAll"))}</button>
        <button type="button" class="rl-filter${r.market==="US"?" is-active":""}" data-rl-market="US">${s(l("usStock"))}</button>
        <button type="button" class="rl-filter${r.market==="TW"?" is-active":""}" data-rl-market="TW">${s(l("twStock"))}</button>
      </div>`,X=r.category==="candidate"||r.category==="watch"?"":`<div class="rl-filter-group" role="group" aria-label="${s(l("researchStatusFilters"))}">
        ${W}
      </div>`;e.innerHTML=`
    <div class="rl-tabs-wrap">
      <div class="rl-tabs" role="tablist" aria-label="${s(l("researchCategories"))}">
        ${B(r)}
      </div>
    </div>
    <div class="rl-toolbar" role="toolbar" aria-label="${s(l("researchFilters"))}">
      ${Q}
      ${X}
    </div>
    <div class="rl-shelf-scroll" role="group" aria-label="${s(l("researchShelfFilters"))}">
      ${g}
    </div>
    ${m}
    <p class="rl-counts">${s(l("researchCounts",{books:y.length,papers:b.length,podcasts:p.length,total:d.length}))}</p>
    <div class="rl-lists">
      ${C.join("")}
    </div>`,x(e),ye(e),U(e,a,r)}function U(e,a,r){e.querySelectorAll("[data-rl-cat]").forEach(t=>{t.addEventListener("click",()=>{R(r,t.dataset.rlCat),v(e,a,r,{syncUrl:!0})})}),e.querySelectorAll("[data-rl-market]").forEach(t=>{t.addEventListener("click",()=>{r.market=t.dataset.rlMarket,v(e,a,r,{syncUrl:!1})})}),e.querySelectorAll("[data-rl-status]").forEach(t=>{t.addEventListener("click",()=>{r.status=t.dataset.rlStatus,v(e,a,r,{syncUrl:!1})})}),e.querySelectorAll("[data-rl-shelf]").forEach(t=>{t.addEventListener("click",()=>{r.shelf=t.dataset.rlShelf,I(r),v(e,a,r,{syncUrl:!1})})})}async function ke(e=H){const a=await fetch(e);if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}function me(e,{syncUrl:a=!0,shelf:r=null}={}){return!E||!j?{ok:!1,reason:"not-ready"}:(R(u,G(e)),r&&(u.shelf=r),v(E,j,u,{syncUrl:a}),{ok:!0,category:u.category,state:{...u}})}function Ce(){return u.category}async function we(e="#rl-root",a=H,r={}){const t=typeof e=="string"?document.querySelector(e):e;if(!t)return{ok:!1,reason:"missing-root"};E=t;try{const n=await ke(a);return j=n,u={category:"menu",market:"all",type:"all",shelf:"all",status:"all",candidate:"all"},R(u,G(r.category??"menu")),r.shelf&&(u.shelf=r.shelf),v(t,n,u,{syncUrl:r.syncUrl!==!1}),{ok:!0,data:n}}catch(n){return t.innerHTML=`<p class="rl-error">${s(l("researchLoadError",{msg:n.message}))}</p>`,{ok:!1,error:n}}}export{S as RESEARCH_BATCH,L as RESEARCH_MENU,Ce as getResearchCategory,we as initResearch,ke as loadResearchLibrary,G as normalizeResearchCategory,z as renderResearchCard,_e as renderResearchSection,me as setResearchCategory};
