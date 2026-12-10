import{e as l,t as a}from"./index-7L5MSwVX.js";const t="https://www.youtube.com/watch?v=7n-e5pe6z4U",o=[1,2,3,4,5,6,7,8,9,10],c=[1,2,3,4,5,6],g=[1,2,3,4],d=[1,2,3];function n(){return`
    <div class="gz-badges" role="list">
      <span class="gz-badge gz-badge-candidate" role="listitem">${l(a("godzillaBadgeCandidate"))}</span>
      <span class="gz-badge gz-badge-watch" role="listitem">${l(a("godzillaBadgeWatch"))}</span>
      <span class="gz-badge gz-badge-us" role="listitem">${l(a("godzillaUsFocus"))}</span>
      <span class="gz-badge gz-badge-self" role="listitem">${l(a("godzillaSelfReport"))}</span>
      <span class="gz-badge gz-badge-listened" role="listitem">${l(a("godzillaListenedBadge"))}</span>
    </div>`}function z(){return o.map(s=>{const e=a(`godzillaThesis${s}Title`),i=a(`godzillaThesis${s}Body`);return`
      <article class="gz-card" data-thesis="${s}">
        <div class="gz-card-num" aria-hidden="true">${s}</div>
        <div class="gz-card-body">
          <h3 class="gz-card-title">${l(e)}</h3>
          <p class="gz-card-text">${l(i)}</p>
        </div>
      </article>`}).join("")}function r(){return`
    <ul class="gz-check-list">
      ${c.map(s=>`<li class="gz-check-item">
          <span class="gz-check-mark" aria-hidden="true">✓</span>
          <span>${l(a(`godzillaCheck${s}`))}</span>
        </li>`).join("")}
    </ul>`}function p(){return`
    <ul class="gz-bullet-list">
      ${g.map(s=>`<li>${l(a(`godzillaOpt${s}`))}</li>`).join("")}
    </ul>`}function $(){return`
    <ul class="gz-bullet-list">
      ${d.map(s=>`<li>${l(a(`godzillaRsu${s}`))}</li>`).join("")}
    </ul>`}function u(s){s.innerHTML=`
    <section class="gz-hero" aria-label="${l(a("godzillaHeroLabel"))}">
      <div class="gz-hero-main">
        <h3 class="gz-hero-kicker">${l(a("godzillaKicker"))}</h3>
        <p class="gz-hero-tagline">${l(a("godzillaTagline"))}</p>
        ${n()}
        <p class="gz-source">
          <span class="gz-source-label">${l(a("godzillaSourceLabel"))}</span>
          <a class="gz-yt" href="${t}" target="_blank" rel="noopener noreferrer">${l(a("godzillaYoutube"))}</a>
          <span class="gz-source-cite">· ${l(a("godzillaSourceCite"))}</span>
        </p>
      </div>
    </section>


    <section class="gz-panel gz-listened" aria-label="${l(a("godzillaStockTitle"))}">
      <h3 class="gz-h3">${l(a("godzillaStockTitle"))}</h3>
      <p class="gz-panel-lead">${l(a("godzillaStockLead"))}</p>
      <ul class="gz-bullet-list gz-stock-list">
        ${[1,2,3,4,5,6].map(e=>`<li>${l(a(`godzillaStock${e}`))}</li>`).join("")}
      </ul>
      <p class="gz-source-note">${l(a("godzillaStockNote"))}</p>
    </section>

    <section class="gz-panel" aria-label="${l(a("godzillaThesesTitle"))}">
      <h3 class="gz-h3">${l(a("godzillaThesesTitle"))}</h3>
      <p class="gz-panel-lead">${l(a("godzillaThesesLead"))}</p>
      <div class="gz-thesis-grid">
        ${z()}
      </div>
    </section>

    <section class="gz-panel" aria-label="${l(a("godzillaChecklistTitle"))}">
      <h3 class="gz-h3">${l(a("godzillaChecklistTitle"))}</h3>
      <p class="gz-panel-lead">${l(a("godzillaChecklistLead"))}</p>
      ${r()}
    </section>

    <div class="gz-two-col">
      <section class="gz-panel" aria-label="${l(a("godzillaOptionsTitle"))}">
        <h3 class="gz-h3">${l(a("godzillaOptionsTitle"))}</h3>
        <p class="gz-panel-lead">${l(a("godzillaOptionsLead"))}</p>
        ${p()}
      </section>
      <section class="gz-panel" aria-label="${l(a("godzillaRsuTitle"))}">
        <h3 class="gz-h3">${l(a("godzillaRsuTitle"))}</h3>
        <p class="gz-panel-lead">${l(a("godzillaRsuLead"))}</p>
        ${$()}
      </section>
    </div>

    <section class="gz-panel gz-tw" aria-label="${l(a("godzillaTwTitle"))}">
      <h3 class="gz-h3">${l(a("godzillaTwTitle"))}</h3>
      <p class="gz-panel-lead">${l(a("godzillaTwLead"))}</p>
      <p class="gz-tw-body">${l(a("godzillaTwBody"))}</p>
    </section>

    <aside class="gz-gate" role="note">
      <strong class="gz-gate-title">${l(a("godzillaGateNote"))}</strong>
      <p class="gz-gate-detail">${l(a("godzillaGateDetail"))}</p>
    </aside>
  `}function b(){return`
    <section class="section godzilla-section" aria-label="${l(a("godzillaTitle"))}">
      <p class="gz-disclaimer" role="note">${l(a("godzillaDisclaimer"))}</p>
      <div id="gz-root" class="gz-root"></div>
    </section>`}function T(s="#gz-root"){const e=typeof s=="string"?document.querySelector(s):s;return e?(u(e),{ok:!0}):{ok:!1}}export{T as initGodzilla,b as renderGodzillaSection};
