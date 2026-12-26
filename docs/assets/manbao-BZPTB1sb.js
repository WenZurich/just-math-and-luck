import{t as l,e as t}from"./index-BFtuGqyO.js";import{o as L}from"./index-BFtuGqyO.js";const C="./data/manbao.json",d=[{id:"about",labelKey:"manbaoCatAbout",blurbKey:"manbaoCatAboutBlurb",countKey:"manbaoLinksCountFmt"},{id:"public",labelKey:"manbaoCatPublic",blurbKey:"manbaoCatPublicBlurb",countKey:"manbaoPostsCountFmt"},{id:"decode",labelKey:"manbaoCatDecode",blurbKey:"manbaoCatDecodeBlurb",countKey:"manbaoPostsCountFmt"},{id:"tech",labelKey:"manbaoCatTech",blurbKey:"manbaoCatTechBlurb",countKey:"manbaoPostsCountFmt"},{id:"giants",labelKey:"manbaoCatGiants",blurbKey:"manbaoCatGiantsBlurb",countKey:"manbaoPostsCountFmt"},{id:"club",labelKey:"manbaoCatClub",blurbKey:"manbaoCatClubBlurb",countKey:"manbaoPostsCountFmt"}];function y(a){return a?[[a.officialSite,"manny-li.com"],[a.essayIndex,"essay"],[a.proHome,"pro.manny-li.com"],[a.proJoin,"join"],[a.proPosts,"posts"]].filter(([n])=>!!n):[]}const p={menu:"menu",about:"about",public:"public",essay:"public",decode:"decode",tech:"tech",giants:"giants",club:"club"};let s=null,r="menu",i=null;function f(a){if(a==null||a==="")return"menu";const e=String(a).trim().toLowerCase();return p[e]?p[e]:"menu"}function h(a){return!a||a==="menu"?"#manbao":`#manbao/${a}`}function g(a,{syncUrl:n=!0}={}){if(r=f(a),n){const e=h(r);location.hash!==e&&history.replaceState(null,"",e)}$()}function K(){var e;const a={about:y(s).length,public:((e=s==null?void 0:s.essays)==null?void 0:e.length)||0};for(const o of(s==null?void 0:s.posts)||[])a[o.category]=(a[o.category]||0)+1;const n=d.map(o=>{const b=a[o.id]||0,c=l(o.countKey).replace("{n}",String(b));return`
      <button type="button" class="pc-menu-card lt-menu-card" data-manbao-cat="${o.id}">
        <span class="lt-menu-head">
          <span class="pc-menu-title">${t(l(o.labelKey))}</span>
          <span class="lt-menu-count">${t(c)}</span>
        </span>
        <span class="pc-menu-blurb">${t(l(o.blurbKey))}</span>
        <span class="pc-menu-cta">${t(l("researchOpenCategory"))}</span>
      </button>`}).join("");return`
    <div class="pc-menu" role="group">
      <p class="pc-menu-lead">${t(l("manbaoMenuLead"))}</p>
      <p class="lt-note">${t((s==null?void 0:s.indexNote)||"")}</p>
      <div class="pc-menu-grid">${n}</div>
    </div>`}function k(){const a=y(s);return`
    <button type="button" class="lt-back" data-manbao-cat="menu">${t(l("manbaoBack"))}</button>
    <h3 class="lt-cat-title">${t(l("manbaoCatAbout"))}</h3>
    <div class="pc-list">
      ${a.map(([n,e])=>`
        <article class="pc-card">
          <header class="pc-card-head">
            <h3 class="pc-card-title">${t(e)}</h3>
          </header>
          <div class="lt-body">
            <a class="lt-official" href="${t(n)}" target="_blank" rel="noopener noreferrer">${t(l("manbaoOpen"))}</a>
          </div>
        </article>`).join("")}
    </div>`}function v(){const a=s.essays||[];return`
    <button type="button" class="lt-back" data-manbao-cat="menu">${t(l("manbaoBack"))}</button>
    <h3 class="lt-cat-title">${t(l("manbaoCatPublic"))}</h3>
    <div class="pc-list">
      ${a.map(n=>`
        <article class="pc-card">
          <header class="pc-card-head">
            <div class="pc-card-identity">
              <span class="pc-card-badge pc-badge-featured">${t(l("manbaoPublicBadge"))}</span>
            </div>
            <h3 class="pc-card-title">${t(n.title)}</h3>
            <p class="pc-card-handle">${t(n.date)}</p>
          </header>
          <div class="lt-body">
            <ul class="lt-points">${n.summary.map(e=>`<li>${t(e)}</li>`).join("")}</ul>
            <a class="lt-official" href="${t(n.url)}" target="_blank" rel="noopener noreferrer">${t(l("manbaoOpen"))}</a>
          </div>
        </article>`).join("")}
    </div>`}function B(){const a=d.find(c=>c.id===r),n=(s.posts||[]).filter(c=>c.category===r),e=new Map;for(const c of n){const u=(c.date||"").slice(0,4)||"—";e.has(u)||e.set(u,[]),e.get(u).push(c)}const b=[...e.keys()].map(c=>{const u=e.get(c).map(m=>`
        <li class="lt-pro-row">
          <a href="${t(m.url)}" target="_blank" rel="noopener noreferrer">${t(m.title)}</a>
          <span class="lt-pro-meta">${t(m.date)} · ${t(l("manbaoPaywallBadge"))}</span>
        </li>`).join("");return`<section class="lt-year"><h4>${t(c)}</h4><ul class="lt-pro-list">${u}</ul></section>`}).join("");return`
    <button type="button" class="lt-back" data-manbao-cat="menu">${t(l("manbaoBack"))}</button>
    <h3 class="lt-cat-title">${t(l((a==null?void 0:a.labelKey)||"manbaoTitle"))}</h3>
    <p class="lt-note">${t(l("manbaoPaywallBadge"))} · ${n.length}</p>
    ${b}`}function $(){const a=i==null?void 0:i.querySelector("#mb-host");if(!a||!s)return;let n=K();r==="about"?n=k():r==="public"?n=v():r!=="menu"&&(n=B()),a.innerHTML=n,a.querySelectorAll("[data-manbao-cat]").forEach(e=>{e.addEventListener("click",()=>g(e.dataset.manbaoCat))})}async function S(a,{category:n="menu",syncUrl:e=!1}={}){if(i=document.querySelector(a),!!i){if(!s){const o=await fetch(C);if(!o.ok)throw new Error(`manbao HTTP ${o.status}`);s=await o.json()}if(r=f(n),e){const o=h(r);location.hash!==o&&history.replaceState(null,"",o)}$()}}export{y as aboutLinks,S as initManbao,f as normalizeManbaoCategory,L as renderManbaoSection,g as setManbaoCategory};
