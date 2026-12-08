import{e,t as a}from"./index-DPtUolL7.js";const n={id:"Xn1EsFe7snQ",watchUrl:"https://www.youtube.com/watch?v=Xn1EsFe7snQ",thumbUrl:"https://i.ytimg.com/vi/Xn1EsFe7snQ/hqdefault.jpg"},i="https://ecorner.stanford.edu",c=[1,2,3,4,5];function r(){return`
    <div class="jh-badges" role="list">
      <span class="jh-badge jh-badge-candidate" role="listitem">${e(a("godzillaBadgeCandidate"))}</span>
      <span class="jh-badge jh-badge-watch" role="listitem">${e(a("godzillaBadgeWatch"))}</span>
      <span class="jh-badge jh-badge-us" role="listitem">${e(a("jensenUsFocus"))}</span>
      <span class="jh-badge jh-badge-talk" role="listitem">${e(a("jensenTalkBadge"))}</span>
      <span class="jh-badge jh-badge-listened" role="listitem">${e(a("jensenListenedBadge"))}</span>
    </div>`}function h(){return c.map(s=>{const t=a(`jensenH${s}Title`),l=a(`jensenH${s}Body`);return`
      <article class="jh-card" data-highlight="${s}">
        <div class="jh-card-num" aria-hidden="true">${s}</div>
        <div class="jh-card-body">
          <h4 class="jh-card-title">${e(t)}</h4>
          <p class="jh-card-text">${e(l)}</p>
        </div>
      </article>`}).join("")}function o(){const s=a("jensenEmbedTitle");return`
    <div class="jh-yt-card" data-yt-id="${e(n.id)}" data-embed-allowed="false">
      <a class="jh-yt-card-media" href="${n.watchUrl}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
        <img
          class="jh-yt-card-thumb"
          src="${n.thumbUrl}"
          alt=""
          width="480"
          height="360"
          loading="lazy"
          decoding="async"
        />
        <span class="jh-yt-card-play" aria-hidden="true"></span>
      </a>
      <div class="jh-yt-card-body">
        <p class="jh-yt-card-kicker">${e(a("jensenYoutube"))}</p>
        <h4 class="jh-yt-card-title">${e(s)}</h4>
        <p class="jh-yt-card-note">${e(a("jensenEmbedBlockedNote"))}</p>
        <a
          class="jh-yt-card-cta"
          href="${n.watchUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >${e(a("jensenWatchCta"))}</a>
      </div>
    </div>`}function d(){return o()}function j(s){s.innerHTML=`
    <section class="jh-hero" aria-label="${e(a("jensenHeroLabel"))}">
      <div class="jh-hero-main">
        <h3 class="jh-hero-kicker">${e(a("jensenKicker"))}</h3>
        <p class="jh-hero-tagline">${e(a("jensenTagline"))}</p>
        ${r()}
        <p class="jh-meta">${e(a("jensenMeta"))}</p>
        <p class="jh-source">
          <span class="jh-source-label">${e(a("godzillaSourceLabel"))}</span>
          <a class="jh-yt" href="${n.watchUrl}" target="_blank" rel="noopener noreferrer">${e(a("jensenYoutube"))}</a>
          <span class="jh-source-cite">· ${e(a("jensenSourceCite"))}</span>
        </p>
        <p class="jh-source jh-source-alt">
          <a class="jh-yt" href="${i}" target="_blank" rel="noopener noreferrer">${e(a("jensenEcorner"))}</a>
        </p>
      </div>
    </section>

    ${d()}


    <section class="jh-panel jh-listened" aria-label="${e(a("jensenStockTitle"))}">
      <h3 class="jh-h3">${e(a("jensenStockTitle"))}</h3>
      <p class="jh-panel-lead">${e(a("jensenStockLead"))}</p>
      <ul class="jh-bullet-list jh-stock-list">
        ${[1,2,3,4,5,6].map(t=>`<li>${e(a(`jensenStock${t}`))}</li>`).join("")}
      </ul>
      <p class="jh-source-note">${e(a("jensenStockNote"))}</p>
    </section>

    <section class="jh-panel" aria-label="${e(a("jensenHighlightsTitle"))}">
      <h3 class="jh-h3">${e(a("jensenHighlightsTitle"))}</h3>
      <p class="jh-panel-lead">${e(a("jensenHighlightsLead"))}</p>
      <div class="jh-highlight-grid">
        ${h()}
      </div>
    </section>

    <section class="jh-panel jh-tw" aria-label="${e(a("jensenTwTitle"))}">
      <h3 class="jh-h3">${e(a("jensenTwTitle"))}</h3>
      <p class="jh-panel-lead">${e(a("jensenTwLead"))}</p>
      <p class="jh-tw-body">${e(a("jensenTwBody"))}</p>
    </section>

    <aside class="jh-gate" role="note">
      <strong class="jh-gate-title">${e(a("jensenGateNote"))}</strong>
      <p class="jh-gate-detail">${e(a("jensenGateDetail"))}</p>
    </aside>
  `}function g(s="#jh-root"){const t=typeof s=="string"?document.querySelector(s):s;return t?(j(t),{ok:!0}):{ok:!1}}export{g as initJensen};
