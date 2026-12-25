import{t as a,e as n}from"./index-BqCuOYqb.js";import{m as O}from"./index-BqCuOYqb.js";const C="./data/berkshire-letters.json",m=[{id:"early",labelKey:"lettersCatEarly",blurbKey:"lettersCatEarlyBlurb"},{id:"nineties",labelKey:"lettersCat90",blurbKey:"lettersCat90Blurb"},{id:"twothousands",labelKey:"lettersCat00",blurbKey:"lettersCat00Blurb"},{id:"tens",labelKey:"lettersCat10",blurbKey:"lettersCat10Blurb"},{id:"recent",labelKey:"lettersCat20",blurbKey:"lettersCat20Blurb"},{id:"special",labelKey:"lettersCatSpecial",blurbKey:"lettersCatSpecialBlurb"}],b={menu:"menu",early:"early",1977:"early",nineties:"nineties","1990s":"nineties",twothousands:"twothousands","2000s":"twothousands",tens:"tens","2010s":"tens",recent:"recent","2020s":"recent",special:"special"};let i=null,c="menu",u=null,d=null;function $(e){if(e==null||e==="")return"menu";const l=String(e).trim().toLowerCase();if(b[l])return b[l];if(/^\d{4}$/.test(l)){const t=Number(l);if(t>=1977&&t<=1989)return"early";if(t>=1990&&t<=1999)return"nineties";if(t>=2e3&&t<=2009)return"twothousands";if(t>=2010&&t<=2019)return"tens";if(t>=2020&&t<=2025)return"recent"}return"menu"}function S(e,r){return r==="special"?"#letters/special":r&&/^\d{4}$/.test(String(r))?`#letters/${r}`:!e||e==="menu"?"#letters":`#letters/${e}`}function h(e){return((i==null?void 0:i.letters)||[]).filter(r=>r.category===e)}function L(e){const l=h(e).filter(t=>t.access!=="link-only").reduce((t,s)=>!t||s.year>t.year?s:t,null);return l?String(l.year):null}function k(e){if(e==="special")return((i==null?void 0:i.letters)||[]).find(l=>l.access==="link-only")||null;if(e==null||!/^\d{4}$/.test(String(e)))return null;const r=Number(e);return((i==null?void 0:i.letters)||[]).find(l=>l.year===r&&l.access!=="link-only")||null}function f(e,{syncUrl:r=!0,year:l}={}){const t=e==null||e===""?"menu":String(e).trim(),s=/^\d{4}$/.test(t)?t:null,y=t.toLowerCase()==="special",o=l!=null&&l!==""?String(l):s;if(o==="special"||y&&!s&&o==null?(c="special",u="special"):o&&/^\d{4}$/.test(o)?(c=$(o),u=o):(c=$(t),c==="menu"?u=null:c==="special"?u="special":u=L(c)),r){const p=S(c,u);location.hash!==p&&history.replaceState(null,"",p)}R()}function K(e){return e.title?e.title:String(e.year)}function v(e){const r=e.filter(t=>t.access!=="link-only");if(r.length<2)return"";const l=r.slice().sort((t,s)=>s.year-t.year).map(t=>{const s=String(t.year)===String(u);return`<button type="button" class="lt-year-chip${s?" is-on":""}" data-letter-year="${t.year}" aria-pressed="${s?"true":"false"}">${t.year}</button>`}).join("");return`
    <div class="lt-year-rail" role="group" aria-label="${n(a("lettersYearRail"))}">
      ${l}
    </div>`}function w(e){if(!e)return`<p class="lt-note">${n(a("lettersMissing"))}</p>`;const r=e.access==="read",l=r?a("lettersReadBadge"):a("lettersLinkBadge"),t=r?"pc-badge-featured":"pc-badge-stub",s=r?`<ul class="lt-points">${e.bullets.map(g=>`<li>${n(g)}</li>`).join("")}</ul>`:`<p class="lt-linkonly">${n(a("lettersLinkOnlyNote"))}</p>`,o=String(e.url||"").toLowerCase().endsWith(".pdf")?a("lettersReaderOpenPdf"):a("lettersReaderOpen");return`
    <article class="lt-reader" id="${e.access==="link-only"?`letter-${e.year}-special`:`letter-${e.year}`}">
      <header class="lt-reader-head">
        <span class="pc-card-badge ${t}">${n(l)}</span>
        <h3 class="lt-reader-title">${n(K(e))}</h3>
        <p class="lt-reader-by">${n(a("lettersAuthor"))}：${n(e.author)}</p>
      </header>
      ${s}
      <div class="lt-reader-stage" role="region" aria-label="${n(a("lettersReaderRegion"))}">
        <p class="lt-reader-note">${n(a("lettersReaderNote"))}</p>
        <a class="lt-reader-open" href="${n(e.url)}" target="_blank" rel="noopener noreferrer">${n(o)}</a>
        <p class="lt-reader-src">${n(a("lettersOfficialHost"))}</p>
      </div>
    </article>`}function A(){const e={};for(const l of(i==null?void 0:i.letters)||[])e[l.category]=(e[l.category]||0)+1;const r=m.map(l=>{const t=e[l.id]||0,s=a("lettersCountFmt").replace("{n}",String(t));return`
      <button type="button" class="pc-menu-card lt-menu-card" data-letter-cat="${l.id}">
        <span class="lt-menu-head">
          <span class="pc-menu-title">${n(a(l.labelKey))}</span>
          <span class="lt-menu-count">${n(s)}</span>
        </span>
        <span class="pc-menu-blurb">${n(a(l.blurbKey))}</span>
        <span class="pc-menu-cta">${n(a("researchOpenCategory"))}</span>
      </button>`}).join("");return`
    <div class="pc-menu" role="group">
      <p class="pc-menu-lead">${n(a("lettersMenuLead"))}</p>
      <div class="pc-menu-grid">${r}</div>
    </div>`}function B(){const e=h(c),r=m.find(t=>t.id===c),l=k(u);return`
    <button type="button" class="lt-back" data-letter-cat="menu">${n(a("lettersBack"))}</button>
    <h3 class="lt-cat-title">${n(a((r==null?void 0:r.labelKey)||"lettersTitle"))}</h3>
    ${v(e)}
    ${w(l)}`}function R(){const e=d==null?void 0:d.querySelector("#lt-host");!e||!i||(e.innerHTML=c==="menu"?A():B(),e.querySelectorAll("[data-letter-cat]").forEach(r=>{r.addEventListener("click",()=>f(r.dataset.letterCat))}),e.querySelectorAll("[data-letter-year]").forEach(r=>{r.addEventListener("click",()=>f(r.dataset.letterYear))}))}async function E(e,{category:r="menu",year:l,syncUrl:t=!1}={}){if(d=document.querySelector(e),!!d){if(!i){const s=await fetch(C);if(!s.ok)throw new Error(`letters HTTP ${s.status}`);i=await s.json()}f(r,{syncUrl:t,year:l})}}export{E as initLetters,$ as normalizeLettersCategory,O as renderLettersSection,f as setLettersCategory};
